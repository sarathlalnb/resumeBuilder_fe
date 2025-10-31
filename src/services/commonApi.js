import axios from "axios";

const commonApi = async (method,url,reqBody)=>{

    let configObj = {
        data : reqBody,
        url : url,
        method : method
    }

    return await axios(configObj).then((res)=>{
        return res
    }).catch((err)=>{
        return err
    })

}

    export default commonApi