import axios from "axios";
export default axios.create({
     baseURL : 'http://192.168.1.106:8000/api'
     // baseURL : 'http://10.0.9.179:8000/api'
});
    
