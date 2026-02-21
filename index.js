// Get user data from API using async/await
// Gikan sa API i use async/await para makuha ang user data 
async function getUsers() {
    try {
        // pag mag loading ang page, ipakita ang loading message
        document.getElementById('loading').style.display = 'block';
        document.getElementById('error').style.display = 'none';
        
        // Fetch data from API
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        // check niya if mag response ang API, if not, throw error
        if (!response.ok) {
            throw new Error('Failed to fetch users');
        }
        
        // Convert response to JSON
        const users = await response.json();
        
        // magdisplay ang users sa page
        displayUsers(users);
        
    } catch (error) {
        // Handle errors using try..catch
        document.getElementById('error').style.display = 'block';
        document.getElementById('error').textContent = 'Error: ' + error.message;
    } finally {
        // Hide loading (whether success or error)
        document.getElementById('loading').style.display = 'none';
    }
}

// Display users on page
function displayUsers(users) {
    const container = document.getElementById('users');
    container.innerHTML = '';
    
    // Loop through each user and create card
    users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'user-card';
        
        // Display only Name, Email, and City
        card.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>City:</strong> ${user.address.city}</p>
        `;
        
        container.appendChild(card);
    });
}

// Start when page loads
window.onload = getUsers;