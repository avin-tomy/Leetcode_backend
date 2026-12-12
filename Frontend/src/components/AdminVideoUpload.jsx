import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useForm, useWatch } from 'react-hook-form';
import axios from 'axios';
import { CircleCheck, CircleX, CloudUpload, Film } from 'lucide-react';
import axiosClient from '../utils/axios';
import { formatDuration } from '../utils/problemMeta';
import PageHeader from './PageHeader';

const MAX_SIZE = 100 * 1024 * 1024;

const formatFileSize = (bytes) => {
  if (!bytes) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  return `${parseFloat((bytes / 1024 ** i).toFixed(1))} ${units[i]}`;
};

function AdminVideoUpload() {
  const { problemId } = useParams();
  const [problemTitle, setProblemTitle] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedVideo, setUploadedVideo] = useState(null);
  const [dragging, setDragging] = useState(false);

  const { register, handleSubmit, control, setValue, formState: { errors }, reset, setError, clearErrors } = useForm();
  const selectedFile = useWatch({ control, name: 'videoFile' })?.[0];

  useEffect(() => {
    let cancelled = false;
    axiosClient.get(`/userProblem/fetch/${problemId}`)
      .then(({ data }) => { if (!cancelled) setProblemTitle(data.title); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [problemId]);

  const onSubmit = async (data) => {
    const file = data.videoFile[0];
    setUploading(true);
    setUploadProgress(0);
    setUploadedVideo(null);
    clearErrors();

    try {
      const signatureResponse = await axiosClient.get(`/videoSolution/upload/${problemId}`);
      const { api_key, signature, timestamp, public_id, upload_url } = signatureResponse.data;

      const formData = new FormData();
      formData.append('file', file);
      formData.append('api_key', api_key);
      formData.append('signature', signature);
      formData.append('timestamp', timestamp);
      formData.append('public_id', public_id);

      const uploadResponse = await axios.post(upload_url, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const total = progressEvent.total || file.size;
          setUploadProgress(Math.round((progressEvent.loaded * 100) / total));
        },
      });

      const metadataResponse = await axiosClient.post('/videoSolution/save', {
        problemId,
        publicId: uploadResponse.data.public_id,
      });

      setUploadedVideo(metadataResponse.data.videoSolution);
      reset();
    } catch (err) {
      console.error('Upload error: ', err);
      setError('root', {
        type: 'manual',
        message: err.response?.data?.error || err.response?.data?.message || 'Upload failed. Please try again.',
      });
    } finally {
      setUploading(false);
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (uploading || !e.dataTransfer.files?.length) return;
    setValue('videoFile', e.dataTransfer.files, { shouldValidate: true });
  };

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader backTo="/admin/video" backLabel="Video solutions" title="Upload video solution" description={problemTitle ? `For "${problemTitle}"` : 'Upload an editorial video for this problem.'} />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-box border border-base-300 bg-base-100 p-6">
        <label
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-box border-2 border-dashed p-10 text-center transition-colors ${
            dragging ? 'border-primary bg-primary/5' : errors.videoFile ? 'border-error/60' : 'border-base-300 hover:border-primary/60'
          } ${uploading ? 'pointer-events-none opacity-60' : ''}`}
        >
          <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary"><CloudUpload size={22} /></span>
          <span>
            <span className="font-medium text-primary">Choose a video</span> or drag it here
            <span className="mt-1 block text-xs text-base-content/55">MP4, MOV or WebM, up to 100 MB</span>
          </span>
          <input
            type="file"
            accept="video/*"
            className="sr-only"
            disabled={uploading}
            {...register('videoFile', {
              validate: {
                required: (files) => (files && files[0]) || 'Please select a video file',
                isVideo: (files) => !files?.[0] || files[0].type.startsWith('video/') || 'Please select a valid video file',
                fileSize: (files) => !files?.[0] || files[0].size <= MAX_SIZE || 'File size must be less than 100 MB',
              },
            })}
          />
        </label>
        {errors.videoFile && <p className="-mt-2 text-sm text-error">{errors.videoFile.message}</p>}

        {selectedFile && (
          <div className="flex items-center gap-3 rounded-box border border-base-300 bg-base-200/50 p-3">
            <span className="grid size-10 place-items-center rounded-lg bg-base-300 text-base-content/70"><Film size={18} /></span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">{selectedFile.name}</span>
              <span className="block text-xs text-base-content/55">{formatFileSize(selectedFile.size)}</span>
            </span>
          </div>
        )}

        {uploading && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>{uploadProgress < 100 ? 'Uploading…' : 'Processing…'}</span>
              <span className="tabular-nums">{uploadProgress}%</span>
            </div>
            <progress className="progress progress-primary w-full" value={uploadProgress} max="100" />
          </div>
        )}

        {errors.root && (
          <div role="alert" className="alert alert-error alert-soft"><CircleX size={18} /><span>{errors.root.message}</span></div>
        )}

        {uploadedVideo && (
          <div role="status" className="alert alert-success alert-soft">
            <CircleCheck size={18} />
            <div>
              <h3 className="font-semibold">Upload successful</h3>
              <p className="text-sm">Duration {formatDuration(uploadedVideo.duration)} · {new Date(uploadedVideo.uploadedAt).toLocaleString()}</p>
            </div>
            <Link to={`/problem/${problemId}`} className="btn btn-sm">View problem</Link>
          </div>
        )}

        <div className="flex justify-end gap-3">
          <Link to="/admin/video" className="btn btn-ghost">Cancel</Link>
          <button type="submit" disabled={uploading} className="btn btn-primary">
            {uploading && <span className="loading loading-spinner loading-sm" />}
            {uploading ? 'Uploading…' : 'Upload video'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AdminVideoUpload;
