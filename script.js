// GitHub username - replace with your own
const GITHUB_USERNAME = 'your-github-username';

// Fetch user profile data
async function fetchUserProfile() {
    try {
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
        const userData = await response.json();
        
        // Update profile information
        document.getElementById('name').textContent = userData.name || userData.login;
        document.getElementById('bio').textContent = userData.bio || 'Developer passionate about creating amazing web experiences';
        document.getElementById('avatar').src = userData.avatar_url;
        document.getElementById('profile-details').textContent = userData.bio || 
            'I am a passionate developer who loves to create amazing web experiences. I specialize in modern web technologies and enjoy solving complex problems.';
        
        // Add contact information
        const contactInfoDiv = document.getElementById('contact-info');
        contactInfoDiv.innerHTML = `
            ${userData.email ? `<div class="contact-item"><strong>Email:</strong> <a href="mailto:${userData.email}" class="contact-link">${userData.email}</a></div>` : ''}
            ${userData.blog ? `<div class="contact-item"><strong>Website:</strong> <a href="${userData.blog}" class="contact-link">${userData.blog}</a></div>` : ''}
            ${userData.location ? `<div class="contact-item"><strong>Location:</strong> ${userData.location}</a></div>` : ''}
            <div class="contact-item"><strong>GitHub:</strong> <a href="${userData.html_url}" class="contact-link">${userData.html_url}</a></div>
        `;
    } catch (error) {
        console.error('Error fetching user profile:', error);
    }
}

// Fetch user repositories
async function fetchUserRepos() {
    try {
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&direction=desc`);
        const reposData = await response.json();
        
        // Filter out forked repositories and take the latest ones
        const originalRepos = reposData.filter(repo => !repo.fork).slice(0, 6);
        
        const projectsContainer = document.getElementById('projects-container');
        projectsContainer.innerHTML = '';
        
        originalRepos.forEach(repo => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            
            projectCard.innerHTML = `
                <h3>${repo.name}</h3>
                <p>${repo.description || 'No description provided'}</p>
                <div class="repo-stats">
                    <span>⭐ ${repo.stargazers_count}</span>
                    <span>🍴 ${repo.forks_count}</span>
                    <span>🐛 ${repo.open_issues_count} issues</span>
                </div>
                <div class="languages">
                    <span class="language-tag">${repo.language || 'N/A'}</span>
                </div>
                <a href="${repo.html_url}" target="_blank" class="cta-button" style="margin-top: 1rem; display: inline-block;">View Repository</a>
            `;
            
            projectsContainer.appendChild(projectCard);
        });
    } catch (error) {
        console.error('Error fetching repositories:', error);
    }
}

// Initialize the portfolio when the page loads
document.addEventListener('DOMContentLoaded', () => {
    fetchUserProfile();
    fetchUserRepos();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop - 70,
            behavior: 'smooth'
        });
    });
});