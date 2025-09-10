const React = require("react");
const { useReducer, createContext, useEffect } = require("react");
const axios = require("axios");
const { useRouter } = require("next/router");
//initial state
const initialstate ={
    user:null,
};

const Context = createContext();

const rootReducer = (state,action)=>{
    switch(action.type){
        case 'LOGIN':
            return {...state,user:action.payload };
        case 'LOGOUT':
            return {...state,user:null };
        default:
            return state;
    }
};

//context provider
const Provider = ({children})=>{
    const [state,dispatch]=useReducer(rootReducer,initialstate);

    //router
    const router= useRouter();

    useEffect(()=>{
        dispatch({
            type:"LOGIN",
            payload: JSON.parse(window.localStorage.getItem("user")),
        });
    },[]);

    axios.interceptors.response.use(
        function(response){
            //any status code that lies bw of 2xx this function to trigger
            return response;
        },
        function(error){
            //any status code that falls outside the range of 2xx cause this func to trigger
            let res = error.response;
            if(res.status === 401 && res.config && !res.config.__isRetryRequest){
                return new Promise((resolve,reject)=>{
                    axios.get('/api/logout')
                    .then((data)=>{
                        console.log("/401 error > logout",data)
                        dispatch({type :'LOGOUT'});
                        window.localStorage.removeItem("user");
                        router.push("/login");
                    })
                    .catch((err)=>{
                        console.log("Axios Interceptors Err", err);
                        reject(error);
                    })
                })
            }
            return Promise.reject(error);
        }
    )

    useEffect(()=>{
        const getCsrfToken = async ()=>{
            const {data} = await axios.get('/api/csrf-token');
            console.log("CSRF - ",data);
            axios.defaults.headers['X-CSRF-Token'] = data.getCsrfToken;
        };
        getCsrfToken();
    },[])

    return(
        <Context.Provider value={{state,dispatch}}>
            {children}
        </Context.Provider>
    )
}
module.exports = { Context, Provider };
