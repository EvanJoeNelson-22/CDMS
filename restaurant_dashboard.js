document.addEventListener('DOMContentLoaded', async () => {
    // Check authentication
    const token = localStorage.getItem('restaurantToken');
    if (!token) {
        alert('Please login first');
        window.location.href = 'restaurant_login.html';
        return;
    }

    // Load organizations for dropdown
    const orgSelect = document.getElementById('organization_id');
    try {
        const res = await fetch('/api/organizations/all', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
            const organizations = await res.json();
            organizations.forEach(org => {
                const option = document.createElement('option');
                option.value = org._id;
                option.textContent = org.name;
                orgSelect.appendChild(option);
            });
        } else {
            console.error('Failed to load organizations');
        }
    } catch (error) {
        console.error('Error loading organizations:', error);
    }

    // Load donation history
    const historyContainer = document.getElementById('donationHistory');
    try {
        const res = await fetch('/api/food_donations/history', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (res.ok) {
            const donations = await res.json();
            
            if (donations.length === 0) {
                historyContainer.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-inbox"></i>
                        <p>No donations made yet.</p>
                    </div>
                `;
            } else {
                historyContainer.innerHTML = '';
                donations.forEach(donation => {
                    const div = document.createElement('div');
                    div.classList.add('donation-item');
                    
                    // Determine status class
                    let statusClass = 'status-offered';
                    if (donation.status === 'accepted') statusClass = 'status-accepted';
                    if (donation.status === 'picked-up') statusClass = 'status-completed';
                    if (donation.status === 'declined') statusClass = 'status-declined';
                    
                    div.innerHTML = `
                        <div class="donation-details">
                            <div class="detail-row">
                                <i class="fas fa-hamburger"></i>
                                <span><strong>Food Type:</strong> ${donation.food_type}</span>
                            </div>
                            <div class="detail-row">
                                <i class="fas fa-balance-scale"></i>
                                <span><strong>Quantity:</strong> ${donation.quantity} servings</span>
                            </div>
                            <div class="detail-row">
                                <i class="fas fa-clock"></i>
                                <span><strong>Expiry:</strong> ${new Date(donation.expiry_time).toLocaleString()}</span>
                            </div>
                            <div class="detail-row">
                                <i class="fas fa-map-marker-alt"></i>
                                <span><strong>Pickup:</strong> ${donation.pickup_location}</span>
                            </div>
                            <div class="detail-row">
                                <i class="fas fa-hands-helping"></i>
                                <span><strong>Organization:</strong> ${donation.organization_name || 'Unknown'}</span>
                            </div>
                            <div class="detail-row ${statusClass}">
                                <i class="fas fa-info-circle"></i>
                                <span><strong>Status:</strong> ${donation.status.toUpperCase()}</span>
                            </div>
                        </div>
                    `;
                    historyContainer.appendChild(div);
                });
            }
        } else {
            historyContainer.innerHTML = '<p class="error">Error loading donation history.</p>';
        }
    } catch (error) {
        console.error('Error:', error);
        historyContainer.innerHTML = '<p class="error">Error loading donation history.</p>';
    }

    // Handle food donation form submission
    const donationForm = document.getElementById('foodDonationForm');
    donationForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(donationForm);
        const data = Object.fromEntries(formData.entries());

        try {
            const res = await fetch('/api/food_donations/create', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(data),
            });
            
            if (res.ok) {
                alert('Donation offered successfully! Awaiting charity response.');
                donationForm.reset();
                window.location.reload();
            } else {
                const error = await res.text();
                alert('Error submitting donation: ' + error);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error: ' + error.message);
        }
    });

    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('restaurantToken');
            localStorage.removeItem('restaurantUser');
            alert('Logged out successfully');
            window.location.href = '../index.html';
        });
    }
});
