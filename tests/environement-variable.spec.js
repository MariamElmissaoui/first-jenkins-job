import{test}from "@playwright/test";
 
test("@env-test Testing environement variable ",async({page})=>{

    console.log(`username is: ${process.env.PRACTICE_USERNAME}`);
    console.log(`Password is: ${process.env.PRACTICE_password}`);

});

