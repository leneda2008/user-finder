const userInput = document.getElementById('user-id');
const searchButton = document.getElementById('search-btn');
const userResult = document.getElementById('user-result');
searchButton.addEventListener('click', () => {
    const userId = userInput.value;

    if (!userId || userId < 1 || userId > 10) {
        userResult.textContent = "please enter a valid user ID (1-10).";
        return;
    }
    async function fetchUser() {
        userResult.innerHTML= 
        `<p class="text-purple-400">Loading user...</p>`;
        try {
            const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
            if (!response.ok) {
                throw new Error("Failed to fetch user");
            }
            const user = await response.json();
            userResult.innerHTML = `
             <div class="bg-slate-800 border border-slate-700 p-5 rounded-xl space-y-3 shadow-lg">
                 <h2 class="text-xl font-bold text-purple-400">${user.name}</h2>
                 <p class="text-slate-300">Email: ${user.email}</p>
                 <p class="text-slate-300">City: ${user.address.city}</p>
                 <p class="text-slate-300">Phone: ${user.phone}</p>
               </div>
            `;
        } catch (error) {
            userResult.innerHTML = `
                <p class="text-red-400">Error: ${error.message}</p>
            `;  
        }
    }
    fetchUser();


    userInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            searchButton.click();
        }
    });
});