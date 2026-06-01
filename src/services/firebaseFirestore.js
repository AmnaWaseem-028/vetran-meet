// Firebase Firestore Service
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  deleteDoc,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot
} from 'firebase/firestore';
import { db } from '../firebase/config';

// Users collection
export const usersCollection = collection(db, 'users');
export const postsCollection = collection(db, 'posts');
export const eventsCollection = collection(db, 'events');

// User operations
export const createUser = async (userId, userData) => {
  try {
    await setDoc(doc(db, 'users', userId), {
      ...userData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    console.error('Error creating user:', error);
    return { success: false, error: error.message };
  }
};

export const getUser = async (userId) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (userDoc.exists()) {
      return { success: true, data: { id: userDoc.id, ...userDoc.data() } };
    }
    return { success: false, error: 'User not found' };
  } catch (error) {
    console.error('Error getting user:', error);
    return { success: false, error: error.message };
  }
};

export const updateUser = async (userId, userData) => {
  try {
    await updateDoc(doc(db, 'users', userId), {
      ...userData,
      updatedAt: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating user:', error);
    return { success: false, error: error.message };
  }
};

export const getAllUsers = async () => {
  try {
    const querySnapshot = await getDocs(usersCollection);
    const users = [];
    querySnapshot.forEach((doc) => {
      users.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: users };
  } catch (error) {
    console.error('Error getting users:', error);
    return { success: false, error: error.message };
  }
};

// Post operations
export const createPost = async (postData) => {
  try {
    const docRef = await addDoc(postsCollection, {
      ...postData,
      createdAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating post:', error);
    return { success: false, error: error.message };
  }
};

export const getPosts = async (userId = null) => {
  try {
    let q;
    if (userId) {
      q = query(postsCollection, where('userId', '==', userId), orderBy('createdAt', 'desc'));
    } else {
      q = query(postsCollection, orderBy('createdAt', 'desc'));
    }
    const querySnapshot = await getDocs(q);
    const posts = [];
    querySnapshot.forEach((doc) => {
      posts.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: posts };
  } catch (error) {
    console.error('Error getting posts:', error);
    return { success: false, error: error.message };
  }
};

// Event operations
export const createEvent = async (eventData) => {
  try {
    const docRef = await addDoc(eventsCollection, {
      ...eventData,
      createdAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating event:', error);
    return { success: false, error: error.message };
  }
};

export const getEvents = async (filters = {}) => {
  try {
    let q = eventsCollection;
    
    if (filters.hobby) {
      q = query(q, where('hobby', '==', filters.hobby));
    }
    
    if (filters.creatorId) {
      q = query(q, where('creatorId', '==', filters.creatorId));
    }
    
    q = query(q, orderBy('createdAt', 'desc'));
    
    const querySnapshot = await getDocs(q);
    const events = [];
    querySnapshot.forEach((doc) => {
      events.push({ id: doc.id, ...doc.data() });
    });
    
    // Filter by location if provided
    let filteredEvents = events;
    if (filters.location) {
      filteredEvents = events.filter(event => 
        event.location?.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    
    return { success: true, data: filteredEvents };
  } catch (error) {
    console.error('Error getting events:', error);
    return { success: false, error: error.message };
  }
};

export const updateEvent = async (eventId, eventData) => {
  try {
    await updateDoc(doc(db, 'events', eventId), {
      ...eventData,
      updatedAt: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating event:', error);
    return { success: false, error: error.message };
  }
};

// Real-time listeners
export const subscribeToPosts = (callback) => {
  const q = query(postsCollection, orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const posts = [];
    snapshot.forEach((doc) => {
      posts.push({ id: doc.id, ...doc.data() });
    });
    callback(posts);
  });
};

export const subscribeToEvents = (callback, filters = {}) => {
  let q = eventsCollection;
  
  if (filters.hobby) {
    q = query(q, where('hobby', '==', filters.hobby));
  }
  
  q = query(q, orderBy('createdAt', 'desc'));
  
  return onSnapshot(q, (snapshot) => {
    const events = [];
    snapshot.forEach((doc) => {
      events.push({ id: doc.id, ...doc.data() });
    });
    callback(events);
  });
};

