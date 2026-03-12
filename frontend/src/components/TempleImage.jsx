import useWikiImage from '../hooks/useWikiImage';

const TempleImage = ({ templeName, className = 'temple-wiki-img' }) => {
  const { imageUrl, loading } = useWikiImage(templeName);

  if (loading) {
    return (
      <div className="temple-image-placeholder temple-img-loading">
        <div className="img-loader"></div>
      </div>
    );
  }

  if (imageUrl) {
    return <img src={imageUrl} alt={templeName} className={className} />;
  }

  return (
    <div className="temple-image-placeholder">
      <span className="temple-icon">🕉️</span>
    </div>
  );
};

export default TempleImage;