async function searchModel() {

    // Get the unit abbreviation entered by the user.
    const code = document
        .getElementById("unitCode")
        .value
        .trim()
        .toUpperCase();

    const result = document.getElementById("result");

    // Check if the input is empty.
    if (!code) {
        result.innerHTML = "<p>Please enter a unit code.</p>";
        return;
    }

    try {

        // Send a request to the backend API.
        const response = await fetch(
            `http://localhost:3000/api/models/${code}`
        );

        // Check whether the model exists.
        if (!response.ok) {
            throw new Error("Model not found");
        }

        const model = await response.json();

        // Display the model information.
        result.innerHTML = `
            <div>${model.name}</div>
            <br>
            <div>Code: ${model.code}</div>
            <br>
            <div>Points: ${model.points}</div>
            <br>
            <div>Type: ${model.type}</div>
            <br>
            <div>Lore: ${model.lore}</div>
`;

    } catch (error) {

        // Display an error message.
        result.innerHTML = "<p>Model not found.</p>";
    }
}