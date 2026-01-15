const store = {
    API_URL: 'http://localhost:5000/api/members',

    async getMembers() {
        try {
            const response = await fetch(this.API_URL);
            if (!response.ok) throw new Error('Failed to fetch members');
            return await response.json();
        } catch (error) {
            console.error('Get Members Error:', error);
            return [];
        }
    },

    async searchMembers(query) {
        try {
            const response = await fetch(`${this.API_URL}/search?query=${query}`);
            if (!response.ok) throw new Error('Failed to search members');
            return await response.json();
        } catch (error) {
            console.error('Search Error:', error);
            return [];
        }
    },

    async addMember(member) {
        try {
            const response = await fetch(this.API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(member),
            });

            if (!response.ok) {
                let errorMessage = 'Failed to add member';
                try {
                    const err = await response.json();
                    errorMessage = err.message || errorMessage;
                } catch (e) {
                    console.error('Error parsing error response:', e);
                    errorMessage = response.statusText;
                }
                throw new Error(`Server Error (${response.status}): ${errorMessage}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Add Member Error:', error);
            if (error.message.includes('Failed to fetch')) {
                alert('Network Error: Unable to connect to backend server at ' + this.API_URL + '. Ensure server is running on port 5000.');
            } else {
                alert(error.message);
            }
            return null;
        }
    },

    async getMember(id) {
        // Fetch all members and find by ID (since we don't have a specific GET /:id endpoint exposed yet)
        // Or we could implement it, but this is safer given current backend knowledge.
        // Actually, let's use the list cache if possible, but here we fetch fresh.
        const members = await this.getMembers();
        return members.find(m => m._id === id || m.id === id);
    },

    async updateMember(member) {
        try {
            const response = await fetch(`${this.API_URL}/${member.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(member),
            });
            if (!response.ok) throw new Error('Failed to update member');
            return true;
        } catch (error) {
            console.error('Update Member Error:', error);
            alert('Error updating member');
            return false;
        }
    },

    getMembershipStatus(endDate) {
        const today = new Date();
        const end = new Date(endDate);
        today.setHours(0, 0, 0, 0);
        end.setHours(0, 0, 0, 0);
        return end >= today ? 'Active' : 'Expired';
    }
};
