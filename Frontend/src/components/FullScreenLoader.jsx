import Logo from './Logo';

function FullScreenLoader() {
  return (
    <div className="grid min-h-dvh place-items-center bg-base-200">
      <div className="flex flex-col items-center gap-5">
        <Logo to={null} />
        <span className="loading loading-dots loading-md text-primary" aria-label="Loading" />
      </div>
    </div>
  );
}

export default FullScreenLoader;
