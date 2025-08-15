import axios from 'axios';

export const fetchStudents = async () => {
  const { data } = await axios.get('https://dummyjson.com/users');
  // Transform to student data
  return data.users.map(user => ({
    id: user.id,
    name: `${user.firstName} ${user.lastName}`,
    email: user.email,
    course: 'Computer Science', // Example course
    status: user.gender === 'male' ? 'Active' : 'Inactive' // Example logic
  }));
};
