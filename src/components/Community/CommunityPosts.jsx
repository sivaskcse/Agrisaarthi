import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { CROP_TYPES, REGIONS } from '../../utils/languages';
import { Heart, MessageCircle, Filter, Search, Plus, User, MapPin, Calendar, Upload, X, Loader } from 'lucide-react';

const CommunityPosts = () => {
  const { t } = useTranslation();
  const { currentLanguage, userLocation } = useApp();
  const { currentUser } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewPostForm, setShowNewPostForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    cropType: '',
    region: '',
    imageUrl: ''
  });

  // Mock data for demonstration
  const mockPosts = [
    {
      id: '1',
      title: 'Best practices for rice cultivation',
      content: 'I have been growing rice for 10 years and want to share some tips that have helped me increase my yield by 30%.',
      cropType: 'Rice',
      region: 'Punjab',
      userName: 'Rajesh Kumar',
      userLocation: 'Ludhiana, Punjab',
      likes: ['user1', 'user2'],
      comments: [],
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      imageUrl: 'https://images.pexels.com/photos/2382681/pexels-photo-2382681.jpeg'
    },
    {
      id: '2',
      title: 'Organic pest control methods',
      content: 'Sharing my experience with natural pest control methods that are safe and effective.',
      cropType: 'Vegetables',
      region: 'Maharashtra',
      userName: 'Priya Sharma',
      userLocation: 'Pune, Maharashtra',
      likes: ['user3'],
      comments: [],
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      imageUrl: null
    }
  ];
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setPosts(mockPosts);
      setLoading(false);
    }, 1000);
  }, [currentUser, selectedRegion, selectedCrop]);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
  };

  const handleCreatePost = async () => {
    if (!newPost.title || !newPost.content || !currentUser) return;

    setSubmitting(true);
    try {
      const newPostData = {
        id: Date.now().toString(),
        title: newPost.title,
        content: newPost.content,
        cropType: newPost.cropType,
        region: newPost.region || userLocation?.city || userLocation?.formatted || '',
        imageUrl: imagePreview || null,
        userName: currentUser.displayName || currentUser.name || 'Anonymous',
        userLocation: userLocation?.formatted || currentUser.location || '',
        likes: [],
        comments: [],
        createdAt: new Date()
      };

      setPosts(prev => [newPostData, ...prev]);
      
      // Reset form
      setNewPost({ title: '', content: '', cropType: '', region: '', imageUrl: '' });
      setSelectedImage(null);
      setImagePreview(null);
      setShowNewPostForm(false);
      
      alert('Post created successfully!');
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Error creating post');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLikePost = async (postId, currentLikes) => {
    if (!currentUser) return;

    try {
      const userLiked = currentLikes.includes(currentUser.uid);
      
      setPosts(prev => prev.map(post => {
        if (post.id === postId) {
          const updatedLikes = userLiked 
            ? post.likes.filter(uid => uid !== currentUser.uid)
            : [...post.likes, currentUser.uid];
          return { ...post, likes: updatedLikes };
        }
        return post;
      }));
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {t('communityTitle')} 👥
          </h1>
          <p className="text-gray-600">
            {t('communityDesc')}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder={t('search') + ' ' + t('communityPosts').toLowerCase() + '...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">{t('allRegions')}</option>
              {REGIONS.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
            
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">{t('allCrops')}</option>
              {CROP_TYPES.map(crop => (
                <option key={crop} value={crop}>{crop}</option>
              ))}
            </select>
            
            <button
              onClick={() => setShowNewPostForm(true)}
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>{t('newPost')}</span>
            </button>
          </div>
        </div>

        {/* New Post Form */}
        {showNewPostForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              {t('createPost')}
            </h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder={t('postTitle')}
                value={newPost.title}
                onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              
              <textarea
                placeholder={t('shareExperience')}
                value={newPost.content}
                onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              
              {/* Image Upload */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  {t('uploadPhoto')} ({t('optional') || 'Optional'})
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
                  >
                    <Upload className="h-4 w-4" />
                    <span>{t('uploadPhoto')}</span>
                  </label>
                  
                  {imagePreview && (
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <button
                        onClick={clearImage}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row gap-4">
                <select
                  value={newPost.cropType}
                  onChange={(e) => setNewPost({...newPost, cropType: e.target.value})}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">{t('cropType')}</option>
                  {CROP_TYPES.map(crop => (
                    <option key={crop} value={crop}>{crop}</option>
                  ))}
                </select>
                
                <select
                  value={newPost.region}
                  onChange={(e) => setNewPost({...newPost, region: e.target.value})}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">{t('region')}</option>
                  {REGIONS.map(region => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowNewPostForm(false);
                    clearImage();
                    setNewPost({ title: '', content: '', cropType: '', region: '', imageUrl: '' });
                  }}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  {t('cancel')}
                </button>
                <button
                  onClick={handleCreatePost}
                  disabled={submitting || !newPost.title || !newPost.content}
                  className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                >
                  {submitting && <Loader className="h-4 w-4 animate-spin" />}
                  <span>{submitting ? t('loading') : t('createPost')}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Posts */}
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto"></div>
            <p className="text-gray-600 mt-4">{t('loading')}...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow-md p-6">
                {/* Post Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-100 rounded-full p-2">
                      <User className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{post.userName}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <MapPin className="h-3 w-3" />
                        <span>{post.userLocation}</span>
                        <span>•</span>
                        <Calendar className="h-3 w-3" />
                        <span>{post.createdAt.toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    {post.cropType && (
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                        {post.cropType}
                      </span>
                    )}
                    {post.region && (
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                        {post.region}
                      </span>
                    )}
                  </div>
                </div>

                {/* Post Content */}
                <div className="mb-4">
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-700 mb-3">{post.content}</p>
                  
                  {post.imageUrl && (
                    <img
                      src={post.imageUrl}
                      alt="Post"
                      className="w-full max-w-md h-48 object-cover rounded-lg"
                    />
                  )}
                </div>

                {/* Post Actions */}
                <div className="flex items-center justify-between border-t pt-4">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleLikePost(post.id, post.likes || [])}
                      className={`flex items-center space-x-1 transition-colors ${
                        post.likes?.includes(currentUser?.uid) 
                          ? 'text-red-500' 
                          : 'text-gray-600 hover:text-red-500'
                      }`}
                    >
                      <Heart className={`h-5 w-5 ${post.likes?.includes(currentUser?.uid) ? 'fill-current' : ''}`} />
                      <span>{post.likes?.length || 0}</span>
                    </button>
                    
                    <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-500 transition-colors">
                      <MessageCircle className="h-5 w-5" />
                      <span>{post.comments?.length || 0}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredPosts.length === 0 && !loading && (
          <div className="text-center py-8">
            <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">{t('noPosts') || 'No posts found. Be the first to share!'}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityPosts;