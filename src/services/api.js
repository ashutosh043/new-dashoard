
import { ordersData, productsData, profileData, settingsData } from "../data/dummyData";
import { dashboardData ,  usersData} from "../data/dummyData";


const ms=500;


const delay = (ms)=>{
    return new Promise((resolve)=>{
           setTimeout(resolve, ms)
    })
}

// Dashboard API

const getDashboard = async ()=>{
      await delay();
      return dashboardData;
}

const getData = async ()=>{
    await delay();
    return usersData.items;
} 

const getProduct = async ()=>{
    await delay();
    return productsData;
}

const getOrder = async ()=>{
    await delay();
    return ordersData;
}

const getSettings = async ()=>{
    await delay();
    return settingsData;
}

const getProfile = async ()=>{
    await delay();
    return profileData;
}

export const api = {
    getDashboard,
    getData,
    getOrder,
    getProduct,
    getProfile,
    getSettings

}