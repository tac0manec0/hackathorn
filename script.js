// Sample hardcoded data mimicking a backend API response
const issuesData = [
    {
        id: 1,
        title: 'Pothole on Main Street',
        description: 'Large pothole causing traffic issues near the downtown area.',
        category: 'Public Works',
        status: 'Pending',
        location: 'Main Street',
        imageUrl: 'https://via.placeholder.com/400x200.png?text=Pothole',
        date: '2025-09-05'
    },
    {
        id: 2,
        title: 'Overflowing Trash Cans',
        description: 'Trash cans near the park are overflowing, attracting pests.',
        category: 'Sanitation',
        status: 'In Progress',
        location: 'City Park',
        imageUrl: 'https://via.placeholder.com/400x200.png?text=Overflowing+Trash',
        date: '2025-09-04'
    },
    {
        id: 3,
        title: 'Broken Streetlight',
        description: 'Streetlight out on Oak Avenue, creating a safety hazard at night.',
        category: 'Safety',
        status: 'Resolved',
        location: 'Oak Avenue',
        imageUrl: 'https://via.placeholder.com/400x200.png?text=Broken+Streetlight',
        date: '2025-09-03'
    },
    {
        id: 4,
        title: 'Illegal Dumping',
        description: 'Pile of construction debris dumped in the alleyway.',
        category: 'Sanitation',
        status: 'Pending',
        location: 'Industrial District',
        imageUrl: 'https://via.placeholder.com/400x200.png?text=Illegal+Dumping',
        date: '2025-09-05'
    },
    {
        id: 5,
        title: 'Leaking Fire Hydrant',
        description: 'Fire hydrant is leaking water, causing a small flood.',
        category: 'Public Works',
        status: 'In Progress',
        location: 'Elm Street',
        imageUrl: 'https://via.placeholder.com/400x200.png?text=Leaking+Hydrant',
        date: '2025-09-02'
    }
];

// Get references to DOM elements
const issuesList = document.getElementById('issues-list');
const categoryFilter = document.getElementById('category-filter');
const statusFilter = document.getElementById('status-filter');

// Function to render issues on the dashboard
function renderIssues(issues) {
    issuesList.innerHTML = ''; // Clear the current issues
    if (issues.length === 0) {
        issuesList.innerHTML = '<p>No issues found matching the criteria.</p>';
        return;
    }

    issues.forEach(issue => {
        const issueCard = document.createElement('div');
        issueCard.className = 'issue-card';
        issueCard.innerHTML = `
            <img src="${issue.imageUrl}" alt="${issue.title}">
            <div class="issue-card-content">
                <h3>${issue.title}</h3>
                <p><strong>Category:</strong> ${issue.category}</p>
                <p><strong>Location:</strong> ${issue.location}</p>
                <p><strong>Date:</strong> ${issue.date}</p>
                <span class="status ${issue.status.toLowerCase().replace(' ', '-')}">${issue.status}</span>
            </div>
        `;
        issuesList.appendChild(issueCard);
    });
}

// Function to filter issues based on selected values
function filterIssues() {
    const selectedCategory = categoryFilter.value;
    const selectedStatus = statusFilter.value;

    const filteredIssues = issuesData.filter(issue => {
        const categoryMatch = selectedCategory === 'all' || issue.category === selectedCategory;
        const statusMatch = selectedStatus === 'all' || issue.status === selectedStatus;
        return categoryMatch && statusMatch;
    });

    renderIssues(filteredIssues);
}

// Add event listeners to the filters
categoryFilter.addEventListener('change', filterIssues);
statusFilter.addEventListener('change', filterIssues);

// Initial rendering of all issues when the page loads
document.addEventListener('DOMContentLoaded', () => {
    renderIssues(issuesData);
});