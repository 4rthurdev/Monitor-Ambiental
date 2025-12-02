import axios from "axios";

export default axios.create({
  baseURL: "http://localhost:3000"
});
//sempre que for usar o app mobile, o servidor backend deve estar rodando, trocar ""localhost"" pelo ip da maquina, ipconfig e dps troca