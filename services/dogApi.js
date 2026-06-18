const DOG_API_URL = "https://dog.ceo/api/breeds/image/random";

const getRandomDog = async () => {
    const response = await fetch(DOG_API_URL);

    if (!response.ok) {
        throw new Error("Dog API request failed");
    }

    const data = await response.json();

    return {
        breed: data.message.split("/")[4],
        image: data.message,
    };
};

module.exports = {
    getRandomDog,
};