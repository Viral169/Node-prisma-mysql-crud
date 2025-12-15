import prisma from "../database/config.js";

export const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const finduser = await prisma.user.findUnique({
      where: {
        email,
      },
    });
    if (finduser) {
      return res.json({
        success: false,
        status: 400,
        message: "User already exists",
      });
    }
    const newuser = await prisma.user.create({
      data: {
        name,
        email,
        password,
      },
    });

    return res.json({
      success: true,
      status: 200,
      message: "User created successfully",
      data: newuser,
    });
  } catch (e) {
    return res.send(e.message);
  }
};

export const upadateUser = async (req, res) => {
  try {
    const userid = req.params.id;
    const { name, email } = req.body;
    const update_user = await prisma.user.update({
      where: {
        id: Number(userid),
      },
      data: {
        name,
        email,
      },
    });
    return res.json({
      success: true,
      status: 200,
      message: "Profile update successfully",
      data: update_user,
    });
  } catch (e) {
    return res.json({
      status: 500,
      error: e.message,
    });
  }
};

export const getUser = async (req, res) => {
  try {
    const get_user = await prisma.user.findMany({});
    return res.json({
      success: true,
      ststus: 200,
      data: get_user,
    });
  } catch (e) {
    return res.json({
      status: 500,
      error: e.message,
    });
  }
};
export const deleteUser = async (req, res) => {
  const userid = req.params.id;
  try {
    const delete_user = await prisma.user.delete({
      where: {
        id: Number(userid),
      },
    });
    return res.json({
      success: true,
      ststus: 200,
      data: delete_user,
      message: "User deleted successfully",
    });
  } catch (e) {
    return res.json({
      status: 500,
      error: e.message,
    });
  }
};
