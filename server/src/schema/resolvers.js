const {
  getAllUsers,
  getUserById,
  createUser,
  loginUser,
} = require("../data/users");

const resolvers = {
  Query: {
    getUsers: () => getAllUsers(),
    getUserById: (_, { id }) => getUserById(id),
  },
  Mutation: {
    createUser: (_, args) => createUser(args),
    login: (_, { email, password }) => loginUser(email, password),
  },
};

module.exports = resolvers;
