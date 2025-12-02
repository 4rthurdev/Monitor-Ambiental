import axios from "axios";

export default axios.create({
  baseURL: "http://10.119.83.135:3000"
});
//sempre que for usar o app mobile, o servidor backend deve estar rodando, trocar ""localhost"" pelo ip da maquina, ipconfig e dps troca