require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/User');
const Post = require('./models/Post');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// --- Middleware ---
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Access denied' });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
};

// --- Auth Routes ---

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, handle, email, password } = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { handle }] });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      handle,
      email,
      password: hashedPassword
    });

    await user.save();
    
    const token = jwt.sign({ id: user._id, handle: user.handle }, process.env.JWT_SECRET);
    res.status(201).json({ token, user: { id: user._id, name, handle, avatar: user.avatar } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, handle: user.handle }, process.env.JWT_SECRET);
    res.json({ token, user: { id: user._id, name: user.name, handle: user.handle, avatar: user.avatar } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get current user
app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// --- API Routes ---

// Get all posts
app.get('/api/posts', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get trending posts
app.get('/api/posts/trending', async (req, res) => {
  try {
    const posts = await Post.aggregate([
      {
        $addFields: {
          likesCount: { $size: { $ifNull: ["$likes", []] } }
        }
      },
      { $sort: { likesCount: -1, createdAt: -1 } },
      { $limit: 20 }
    ]);
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// Create a post (Protected)
app.post('/api/posts', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const post = new Post({
      user: {
        name: user.name,
        handle: user.handle,
        avatar: user.avatar,
        userId: user._id
      },
      content: req.body.content,
      image: req.body.image
    });

    const newPost = await post.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Like/Unlike a post (Protected)
app.post('/api/posts/:id/like', authenticateToken, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (!post.likes) post.likes = [];

    const index = post.likes.indexOf(req.user.id);
    if (index === -1) {
      post.likes.push(req.user.id);
    } else {
      post.likes.splice(index, 1);
    }

    await post.save();
    res.json(post);
  } catch (err) {
    console.error('Like error:', err);
    res.status(500).json({ message: err.message });
  }
});

// Get user profile
app.get('/api/users/search', async (req, res) => {
  try {
    const query = req.query.q;
    if (!query) return res.json([]);
    
    const users = await User.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { handle: { $regex: query, $options: 'i' } }
      ]
    }).limit(10).select('name handle avatar');
    
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/users/suggestions', authenticateToken, async (req, res) => {
  try {
    const currentUser = await User.findById(req.user.id);
    const users = await User.find({
      _id: { $ne: req.user.id, $nin: currentUser.following }
    }).limit(5).select('name handle avatar bio');
    
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



// Update user profile (Protected)
app.put('/api/users/profile', authenticateToken, async (req, res) => {
  try {
    const { name, bio, avatar } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (name) user.name = name;
    if (bio !== undefined) user.bio = bio;
    if (avatar) user.avatar = avatar;

    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/users/:handle', async (req, res) => {

  try {
    const user = await User.findOne({ handle: req.params.handle }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    const posts = await Post.find({ 'user.handle': req.params.handle }).sort({ createdAt: -1 });
    res.json({ user, posts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Follow/Unfollow User (Protected)
app.post('/api/users/:id/follow', authenticateToken, async (req, res) => {
  try {
    if (req.user.id === req.params.id) return res.status(400).json({ message: "You can't follow yourself" });

    const userToFollow = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user.id);

    if (!userToFollow || !currentUser) return res.status(404).json({ message: 'User not found' });

    const index = userToFollow.followers.indexOf(req.user.id);
    if (index === -1) {
      // Follow
      userToFollow.followers.push(req.user.id);
      currentUser.following.push(req.params.id);
    } else {
      // Unfollow
      userToFollow.followers.splice(index, 1);
      const followIndex = currentUser.following.indexOf(req.params.id);
      if (followIndex > -1) currentUser.following.splice(followIndex, 1);
    }

    await userToFollow.save();
    await currentUser.save();

    res.json({ followers: userToFollow.followers, following: currentUser.following });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add Comment to Post (Protected)
app.post('/api/posts/:id/comments', authenticateToken, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const user = await User.findById(req.user.id);
    
    const comment = {
      user: user.handle,
      text: req.body.text,
      createdAt: new Date()
    };

    post.comments.push(comment);
    await post.save();

    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// --- Bookmark Routes ---

// Toggle Bookmark (Protected)
app.post('/api/posts/:id/bookmark', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (!user.bookmarks) user.bookmarks = [];

    const index = user.bookmarks.indexOf(req.params.id);
    if (index === -1) {
      user.bookmarks.push(req.params.id);
    } else {
      user.bookmarks.splice(index, 1);
    }

    await user.save();
    res.json({ bookmarks: user.bookmarks });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get Bookmarked Posts (Protected)
app.get('/api/bookmarks', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('bookmarks');
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    // Reverse to show latest first
    const bookmarkedPosts = [...user.bookmarks].reverse();
    res.json(bookmarkedPosts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// Seed data route
app.get('/api/seed', async (req, res) => {
  try {
    // 1. Seed Users
    const usersCount = await User.countDocuments();
    if (usersCount === 0) {
      const hashedPassword = await bcrypt.hash('password123', 10);
      const defaultUsers = [
        {
          name: 'Sarah Chen',
          handle: 'sarahcodes',
          email: 'sarah@example.com',
          password: hashedPassword,
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
          bio: 'Full-stack developer and UI enthusiast'
        },
        {
          name: 'Marcus Wright',
          handle: 'mwright_design',
          email: 'marcus@example.com',
          password: hashedPassword,
          avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop',
          bio: 'Product Designer | Minimalist'
        }
      ];
      await User.insertMany(defaultUsers);
    }

    // 2. Seed Posts
    const postsCount = await Post.countDocuments();
    if (postsCount === 0) {
      const sarah = await User.findOne({ handle: 'sarahcodes' });
      const marcus = await User.findOne({ handle: 'mwright_design' });

      const initialPosts = [
        {
          user: {
            name: sarah.name,
            handle: sarah.handle,
            avatar: sarah.avatar,
            userId: sarah._id
          },
          content: "Just finished building a new feature with Framer Motion. The animations are so smooth! 🚀 #webdev #javascript #react",
          image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
          timestamp: '2h ago'
        },
        {
          user: {
            name: marcus.name,
            handle: marcus.handle,
            avatar: marcus.avatar,
            userId: marcus._id
          },
          content: "Design is not just what it looks like and feels like. Design is how it works. - Steve Jobs",
          image: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?w=800&q=80',
          timestamp: '5h ago'
        }
      ];
      await Post.insertMany(initialPosts);
      return res.json({ message: 'Database seeded with users and posts' });
    }
    res.json({ message: 'Database already has data' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
