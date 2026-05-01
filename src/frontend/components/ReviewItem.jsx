import React, { useState } from 'react';
import { Star, ThumbUp, ThumbDown, Edit, Delete, MoreVert } from '@mui/icons-material';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';

const ReviewItem = ({ review, onUpdate, onDelete, currentUserId, isAdmin }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editRating, setEditRating] = useState(review.rating);
  const [editComment, setEditComment] = useState(review.comment || '');
  const [loading, setLoading] = useState(false);

  const canEdit = currentUserId === review.user._id || isAdmin;
  const canDelete = canEdit;

  const handleUpdate = async () => {
    if (!editComment.trim()) {
      toast.error('Comment cannot be empty');
      return;
    }

    setLoading(true);
    try {
      const result = await api.updateReview(review._id, {
        rating: editRating,
        comment: editComment
      });

      if (result.success) {
        toast.success('Review updated successfully');
        setIsEditing(false);
        onUpdate(review._id, result.review);
      } else {
        toast.error(result.message || 'Failed to update review');
      }
    } catch (error) {
      console.error('Error updating review:', error);
      toast.error('Failed to update review');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;

    setLoading(true);
    try {
      const result = await api.deleteReview(review._id);
      if (result.success) {
        toast.success('Review deleted successfully');
        onDelete(review._id);
      } else {
        toast.error(result.message || 'Failed to delete review');
      }
    } catch (error) {
      console.error('Error deleting review:', error);
      toast.error('Failed to delete review');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderStars = (rating, interactive = false) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
        onClick={interactive ? () => setEditRating(i + 1) : undefined}
      />
    ));
  };

  return (
    <div className="border-b border-gray-200 pb-6 mb-6 last:border-b-0 last:pb-0 last:mb-0">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4 flex-1">
          {/* User Avatar */}
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
              {review.user.avatar ? (
                <img
                  src={review.user.avatar}
                  alt={review.user.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <span className="text-gray-600 font-medium">
                  {review.user.name.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
          </div>

          {/* Review Content */}
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <span className="font-medium text-gray-900">{review.user.name}</span>
              <span className="text-gray-500 text-sm">{formatDate(review.createdAt)}</span>
              {review.updatedAt !== review.createdAt && (
                <span className="text-gray-400 text-xs">(edited)</span>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-2 mb-3">
              {isEditing ? renderStars(editRating, true) : renderStars(review.rating)}
              <span className="text-sm text-gray-600">({review.rating}/5)</span>
            </div>

            {/* Comment */}
            {isEditing ? (
              <div className="space-y-3">
                <textarea
                  value={editComment}
                  onChange={(e) => setEditComment(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Write your review..."
                />
                <div className="flex space-x-2">
                  <button
                    onClick={handleUpdate}
                    disabled={loading}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                  >
                    {loading ? 'Updating...' : 'Update'}
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-gray-700 leading-relaxed">{review.comment}</p>
            )}

            {/* Review Images */}
            {review.images && review.images.length > 0 && (
              <div className="flex space-x-2 mt-3">
                {review.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Review image ${index + 1}`}
                    className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Actions Menu */}
        {canEdit && !isEditing && (
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
            >
              <MoreVert className="w-5 h-5" />
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <button
                  onClick={() => {
                    setIsEditing(true);
                    setShowMenu(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit</span>
                </button>
                {canDelete && (
                  <button
                    onClick={() => {
                      handleDelete();
                      setShowMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                  >
                    <Delete className="w-4 h-4" />
                    <span>Delete</span>
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewItem;
