import axios from "axios";

const getDataBarang = async () => {
  const response = await axios.get(
    "http://localhost:5000/api/barang"
  );

  console.log(response.data);
};