import axios from "axios";

export const fetchData = async (user) => {
    
    try {
        const response = await axios.get(`https://api.github.com/users/${user}`);
        

        return response.data;
    } catch (err) {
        console.error(err);
        return null;
    }
};
