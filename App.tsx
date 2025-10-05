
import React, { useState, useCallback, useMemo } from 'react';
import { AspectRatio } from './types';
import { ASPECT_RATIO_OPTIONS } from './constants';
import { generateVideo } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import AnimationPrompt from './components/AnimationPrompt';
import AspectRatioSelector from './components/AspectRatioSelector';
import GenerateButton from './components/GenerateButton';
import LoadingIndicator from './components/LoadingIndicator';
import VideoPlayer from './components/VideoPlayer';
import StepIndicator from './components/StepIndicator';

const App: React.FC = () => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
    const [prompt, setPrompt] = useState('');
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.SQUARE);
    const [isLoading, setIsLoading] = useState(false);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const fileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                const base64String = (reader.result as string).split(',')[1];
                resolve(base64String);
            };
            reader.onerror = (error) => reject(error);
        });
    };

    const handleImageUpload = useCallback((file: File) => {
        const validTypes = ['image/jpeg', 'image/png'];
        if (validTypes.includes(file.type)) {
            setImageFile(file);
            setImagePreviewUrl(URL.createObjectURL(file));
            setError(null);
        } else {
            setError('Invalid file type. Please upload a JPG or PNG image.');
        }
    }, []);

    const handleGenerateClick = async () => {
        if (!imageFile || !prompt) {
            setError('Please upload an image and provide an animation description.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setVideoUrl(null);

        try {
            const imageBase64 = await fileToBase64(imageFile);
            const generatedUrl = await generateVideo(prompt, imageBase64, imageFile.type, aspectRatio);
            setVideoUrl(generatedUrl);
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const isButtonDisabled = useMemo(() => !imageFile || !prompt.trim(), [imageFile, prompt]);

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 lg:p-8">
            <header className="w-full max-w-3xl text-center mb-10">
                <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                    Lemir Studio
                </h1>
                <p className="mt-2 text-lg text-gray-400">Bring your images to life with AI animation.</p>
            </header>

            <main className="w-full max-w-3xl space-y-12">
                {!isLoading && !videoUrl && (
                    <div className="space-y-12">
                        <section className="space-y-4">
                            <StepIndicator step={1} title="Upload Your Starting Image" />
                            <ImageUploader onImageUpload={handleImageUpload} imagePreviewUrl={imagePreviewUrl} />
                        </section>
                        
                        <section className="space-y-4">
                            <StepIndicator step={2} title="Describe Animation" />
                            <AnimationPrompt value={prompt} onChange={setPrompt} />
                        </section>

                        <section className="space-y-4">
                            <StepIndicator step={3} title="Select Aspect Ratio" />
                            <AspectRatioSelector options={ASPECT_RATIO_OPTIONS} selected={aspectRatio} onSelect={setAspectRatio} />
                        </section>

                        <section>
                            <GenerateButton onClick={handleGenerateClick} isLoading={isLoading} disabled={isButtonDisabled} />
                        </section>
                    </div>
                )}
                
                {error && (
                  <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative" role="alert">
                      <strong className="font-bold">Error: </strong>
                      <span className="block sm:inline">{error}</span>
                  </div>
                )}
                
                {isLoading && <LoadingIndicator />}

                {videoUrl && !isLoading && (
                    <section className="flex flex-col items-center">
                        <h2 className="text-3xl font-bold mb-6">Your Animation is Ready!</h2>
                        <VideoPlayer videoUrl={videoUrl} />
                    </section>
                )}
            </main>
        </div>
    );
};

export default App;
