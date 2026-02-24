import { configureStore} from "@reduxjs/toolkit";
import schoolInfo from "./index"


const schoolStored=configureStore({
    reducer:{
        stored:schoolInfo
    }
})

export default schoolStored