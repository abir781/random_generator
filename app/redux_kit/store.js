import { configureStore } from "@reduxjs/toolkit";
import randomreducer from "./Feature";

const store = configureStore({
    reducer:{
        randomx: randomreducer
    },
});

export default store;


