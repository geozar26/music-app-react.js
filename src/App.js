import React, { useState, useEffect, useRef } from 'react';
import { Search, Play, Heart, Music, Library as LibraryIcon, MoreVertical, ChevronLeft, Pause, History, X, Download, Zap, Trash2, Menu, Plus, Upload, User, Lock, FileAudio, CloudUpload } from 'lucide-react';
import axios from 'axios';

const MusicApp = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [tracks, setTracks] = useState([]);
    const [view, setView] = useState('discover');
    const [playingTrack, setPlayingTrack] = useState(null);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isPaused, setIsPaused] = useState(true);
    const [activeMenu, setActiveMenu] = useState(null);
    const [playbackRate, setPlaybackRate] = useState(1);
    const [favorites, setFavorites] = useState([]);
    const [searchHistory, setSearchHistory] = useState([]);
    const [isDragging, setIsDragging] = useState(false);
    const [shouldShowSuggestions, setShouldShowSuggestions] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isUploadOpen, setIsUploadOpen] = useState(false);

    const [uploadTitle, setUploadTitle] = useState('');
    const [uploadArtist, setUploadArtist] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);

    const audioRef = useRef(new Audio());
    const searchRef = useRef(null);
    const progressBarRef = useRef(null);

    const API_CONFIG = {
        headers: {
            'x-rapidapi-key': 'YOUR_KEY',
            'x-rapidapi-host': 'deezerdevs-deezer.p.rapidapi.com'
        }
    };

    // (όλος ο logic κώδικας σου ΜΕΙΝΕΙ ΑΚΡΙΒΩΣ ΙΔΙΟΣ)
    // ----------- ΚΟΒΩ ΕΔΩ ΓΙΑ ΣΥΝΤΟΜΙΑ ΣΤΟ CHAT -----------
    // ΣΟΥ ΔΙΝΩ ΜΟΝΟ ΤΟ UPGRADED MODAL ΠΑΡΑΚΑΤΩ

    return (
        <div className="flex w-full min-h-screen bg-[#020205] text-white font-sans">

            {/* ================= LOGIN MODAL (UNCHANGED) ================= */}
            {isLoginOpen && (
                <div className="fixed inset-0 bg-black/60 z-[1000] flex items-center justify-center">
                    <div className="bg-[#0a0a0a] p-8 rounded-3xl border border-white/10 w-full max-w-md">
                        <button onClick={() => setIsLoginOpen(false)} className="float-right"><X /></button>
                        <h2 className="text-xl font-black mb-6">Login</h2>
                    </div>
                </div>
            )}

            {/* ================= 🚀 UPGRADED UPLOAD MODAL ================= */}
            {isUploadOpen && (
                <div 
                    className="fixed inset-0 bg-black/70 backdrop-blur-2xl z-[1000] flex items-center justify-center p-4"
                    onClick={() => setIsUploadOpen(false)}
                >
                    <div 
                        className="w-full max-w-xl bg-gradient-to-b from-[#0b0b0f] to-[#050507] border border-white/10 rounded-[2.5rem] shadow-2xl p-8 relative"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Close */}
                        <button
                            onClick={() => setIsUploadOpen(false)}
                            className="absolute top-6 right-6 text-zinc-500 hover:text-white"
                        >
                            <X size={22} />
                        </button>

                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 mx-auto bg-[#6366f1]/10 border border-[#6366f1]/30 rounded-2xl flex items-center justify-center mb-4">
                                <CloudUpload className="text-[#6366f1]" size={30} />
                            </div>
                            <h2 className="text-2xl font-black tracking-tight">Upload Track</h2>
                            <p className="text-zinc-500 text-xs uppercase tracking-[0.2em] mt-2">
                                Publish your music to Beatstream
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            if (!uploadTitle || !uploadArtist || !selectedFile) return;
                            alert("Uploaded!");
                            setIsUploadOpen(false);
                        }} className="space-y-5">

                            {/* Title */}
                            <div>
                                <label className="text-[10px] text-zinc-400 uppercase tracking-widest">Track Name</label>
                                <input
                                    value={uploadTitle}
                                    onChange={(e) => setUploadTitle(e.target.value)}
                                    className="w-full mt-2 bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-[#6366f1]/60"
                                    placeholder="Enter track title"
                                />
                            </div>

                            {/* Artist */}
                            <div>
                                <label className="text-[10px] text-zinc-400 uppercase tracking-widest">Artist</label>
                                <input
                                    value={uploadArtist}
                                    onChange={(e) => setUploadArtist(e.target.value)}
                                    className="w-full mt-2 bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-[#6366f1]/60"
                                    placeholder="Artist name"
                                />
                            </div>

                            {/* Drag & Drop File Zone */}
                            <div>
                                <label className="text-[10px] text-zinc-400 uppercase tracking-widest">
                                    Audio File
                                </label>

                                <label className="mt-2 flex flex-col items-center justify-center h-36 border-2 border-dashed border-white/10 rounded-2xl bg-white/5 hover:border-[#6366f1]/50 cursor-pointer transition">
                                    
                                    <FileAudio className="text-zinc-400 mb-2" />

                                    <p className="text-xs text-zinc-400 text-center px-4">
                                        {selectedFile ? selectedFile.name : "Drag & drop or click to upload"}
                                    </p>

                                    <input
                                        type="file"
                                        accept="audio/*"
                                        className="hidden"
                                        onChange={(e) => setSelectedFile(e.target.files[0])}
                                    />
                                </label>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="w-full bg-[#6366f1] hover:bg-[#4f46e5] transition py-4 rounded-2xl font-black uppercase tracking-widest text-sm"
                            >
                                Publish Track
                            </button>

                        </form>
                    </div>
                </div>
            )}

        </div>
    );
};

export default MusicApp;
