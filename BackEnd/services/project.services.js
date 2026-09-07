import mongoose from "mongoose";
import projectmodel from "../db/models/project_model.js";

export const createaproject = async (name, description, id) => {
  try {
    if (!name || !name.trim()) {
      return {
        status: "error",
        message: "Project name is required",
      };
    }
    if (!id) {
      return {
        status: "error",
        message: "User ID is required",
      };
    }

    const trimmedName = name.trim();
    const finalDesc = description && description.trim() ? description.trim() : "Collaborative workspace";

    const existingProject = await projectmodel.findOne({ 
      name: trimmedName.toLowerCase() 
    });
    if (existingProject) {
      return {
        status: "error",
        message: "A project with this name already exists. Please choose another name.",
      };
    }

    const project = await projectmodel.create({
      name: trimmedName,
      description: finalDesc,
      users: [id],
    });

    return {
      status: "success",
      project,
    };
  } catch (err) {
    console.error("Error in createaproject:", err.message);
    if (err.code === 11000) {
      return {
        status: "error",
        message: "A project with this name already exists. Please choose another name.",
      };
    }
    return {
      status: "error",
      message: err.message,
    };
  }
};

export const updateFileTree = async (projectid, fileTree) => {
  try {
    if (!projectid) {
      throw new Error("project id not provided");
    }
    if (!mongoose.Types.ObjectId.isValid(projectid)) {
      throw new Error("invalid project id");
    }
    if (!fileTree || typeof fileTree !== "object") {
      throw new Error("file tree is required and should be an object");
    }

    const project = await projectmodel.findByIdAndUpdate(
      projectid,
      { fileTree },
      { new: true }
    );

    if (!project) {
      throw new Error("project not found");
    }

    return { status: "success", project };
  } catch (error) {
    return { status: "error", message: error.message };
  }
};

export const getallprojectsbyid = async (userid) => {
  try {
    if (!userid) {
      throw new Error("user id required");
    }
    const all_projects = await projectmodel.find({
      users: userid
    })
    return all_projects;
  }

  catch (err) {
    return {
      "status": "error",
      "message": err.message
    }
  }
}

export const adduserstoproject = async (users, projectid, userid) => {
  try {
    if (!users) {
      throw new Error("Users are not present");
    }
    if (!projectid) {
      throw new Error("Invalid project ID");
    }
    if (!userid) {
      throw new Error("User ID is not defined");
    }
    if (!mongoose.Types.ObjectId.isValid(projectid)) {
      throw new Error("Project ID is not in mongoose format");
    }
    users.forEach((user) => {
      if (!mongoose.Types.ObjectId.isValid(user)) {
        throw new Error(`User ID ${user} is not in mongoose format`);
      }
    });
    if (!mongoose.Types.ObjectId.isValid(userid)) {
      throw new Error("User ID is not in mongoose format");
    }
    
    const project = await projectmodel.findOne({
      _id: projectid,
      users: userid,
    });
    // console.log("project id :", projectid);
    // console.log("user id  :", userid);
    // console.log("project :", project);

    if (!project) {
      throw new Error("You are not in the project to add others");
    }

    const updatedProject = await projectmodel.findOneAndUpdate(
      { _id: projectid },
      {
        $addToSet: { users: { $each: users } },
      },
      { new: true }
    );

    return {
      status: "success",
      message: "Users added successfully",
      project: updatedProject,
    };
  } catch (error) {
    console.log("error in adduser projectservices : ", error.message);

    return {
      status: "error",
      message: error.message,
    };
  }
};
export const getproject_ = async (projectid) => {
  try {
    if (!projectid) {
      throw new Error("project services didnot recieve the project id");
    }
    if (!mongoose.Types.ObjectId.isValid(projectid)) {
      throw new Error("project id is not of the mongoose format");
    }
    const project =  await projectmodel.findOne({
      _id: projectid
    }).populate('users');
    // console.log(project);
    
    return {
      "status": "success",
      "project": project
    }
  } catch (error) {
    return {
      "status": "error",
      "message": error.message
    }
  }
}

export const deleteProject = async (projectId, userId) => {
  try {
    if (!projectId) {
      return { status: "error", message: "Project ID is required" };
    }
    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return { status: "error", message: "Invalid project ID format" };
    }
    if (!userId) {
      return { status: "error", message: "User ID is required" };
    }

    // Verify project exists and user is a member of the project
    const project = await projectmodel.findOne({
      _id: projectId,
      users: userId,
    });

    if (!project) {
      return {
        status: "error",
        message: "Project not found or you are not authorized to delete this project",
      };
    }

    // Delete the project
    await projectmodel.findByIdAndDelete(projectId);

    // Clean up associated chats
    try {
      const chatmodel = (await import("../db/models/chat_model.js")).default;
      if (chatmodel) {
        await chatmodel.deleteMany({ project: projectId });
      }
    } catch (chatErr) {
      console.warn("Could not delete project chats:", chatErr.message);
    }

    return {
      status: "success",
      message: "Project deleted successfully",
      projectId,
    };
  } catch (error) {
    console.error("Error in deleteProject service:", error.message);
    return {
      status: "error",
      message: error.message,
    };
  }
};