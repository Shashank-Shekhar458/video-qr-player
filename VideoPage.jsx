function VideoPage() {
  const videoUrl = "https://res.cloudinary.com/fnwzszla/video/upload/v1796150804/sherubhai.mp4";

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4">
      <video
        src={videoUrl}
        controls
        autoPlay
        muted
        playsInline
        className="w-full max-w-4xl rounded-xl"
      />
    </div>
  );
}

export default VideoPage;