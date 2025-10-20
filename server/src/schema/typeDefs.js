const typeDefs = `#graphql
  type Query {
    getUsers: [User]
    getUserById(id: ID!): User
  }

  type Mutation {
    createUser(name: String!, age: Int!, isMarried: Boolean!, email: String!, password: String!): User
    login(email: String!, password: String!): User
  }

  type User {
    id: ID
    name: String
    age: Int
    isMarried: Boolean
    email: String
    password: String
  }
`;

module.exports = typeDefs;
