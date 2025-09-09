// src/api.jsx

export const BASE_URL = `${window.location.origin}/api/`;
/**
 * Fetches all projects from the backend API.
 * @returns {Promise<Array>} A promise that resolves to an array of project objects.
 */
export const getProjects = async () => {
  try {
    const response = await fetch(`${BASE_URL}/projects/`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching projects:", error);
    return []; // Return an empty array on error to prevent app crash
  }
};

/**
 * Fetches all skills from the backend API.
 * @returns {Promise<Array>} A promise that resolves to an array of skill objects.
 */
export const getSkills = async () => {
  try {
    const response = await fetch(`${BASE_URL}/skills/`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching skills:", error);
    return []; // Return an empty array on error
  }
};

/**
 * Sends contact form data to the backend API.
 * @param {object} formData 
 * @returns {Promise<object>} A promise that resolves to the server's response.
 */
export const sendContactMessage = async (formData) => {
  try {
    const response = await fetch(`${BASE_URL}/contact/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    
    if (!response.ok) {
        throw new Error('Failed to send message');
    }
    
    return await response.json();
  } catch (error) {
    console.error("Error sending contact message:", error);
    // Re-throw the error so the component can handle it (e.g., show an alert)
    throw error;
  }
};