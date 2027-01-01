

const firstFunction = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(`first function executed`);
            resolve("resolved after 3 minute");

        }, 3000);
    });
};

async function secendFunction() {
    console.log("calling firstFunction");
    const firstfunctioncall = await firstFunction();

    console.log(firstfunctioncall);

}

secendFunction();
console.log("ending...");
