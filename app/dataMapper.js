import client from "./database.js";

const dataMapper = {
  getLastProducts: async () => {
    const sql = `SELECT name, reference FROM coffee ORDER BY id DESC LIMIT 3;`;
    const result = await client.query(sql);
    return result.rows;
  },

  getAllProducts: async () => {
    const sql = `SELECT name, reference FROM coffee;`;
    const result = await client.query(sql);
    return result.rows;
  },

  getOneProduct: async (id) => {
    const sql = {
      text: `SELECT * FROM coffee WHERE reference = $1;`,
      values: [id],
    };
    const result = await client.query(sql);
    return result.rows[0];
  }
};

export default dataMapper;