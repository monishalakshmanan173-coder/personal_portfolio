const axios = require("axios");

axios.post(
    "https://personal-portfolio-bend-dwnadzx19-monisha15.vercel.app/api/contact",
    {
        name: "Test User",
        email: "test@example.com",
        message: "Testing deployed contact API"
    }
)
.then(response => {
    console.log("SUCCESS:", response.data);
})
.catch(error => {
    console.log("ERROR:", error.response?.data || error.message);
});