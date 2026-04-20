import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import styles from '../AdminForms.module.css';

const ImageUpload = ({ 
    label, 
    value, 
    onChange, 
    previewUrl, 
    className = "",
    onClear 
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setIsDragging(true);
        } else if (e.type === 'dragleave') {
            setIsDragging(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        
        const files = e.dataTransfer.files;
        if (files && files[0]) {
            handleFile(files[0]);
        }
    };

    const handleFile = (file) => {
        if (file && file.type.startsWith('image/')) {
            onChange(file);
        } else {
            alert('Please upload an image file (PNG, JPG, etc.)');
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current.click();
    };

    const clearSelection = (e) => {
        e.stopPropagation();
        if (onClear) {
            onClear();
        } else {
            onChange(null);
        }
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    // Determine the preview to show
    let displayPreview = null;
    if (value instanceof File) {
        displayPreview = URL.createObjectURL(value);
    } else if (previewUrl) {
        displayPreview = previewUrl;
    }

    return (
        <div className={`${styles.imageUploadWrapper} ${className}`}>
            {label && <label className={styles.label}>{label}</label>}
            
            <div 
                className={`${styles.dropZone} ${isDragging ? styles.dropZoneActive : ''} ${displayPreview ? styles.hasPreview : ''}`}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={triggerFileInput}
            >
                <input 
                    type="file" 
                    ref={fileInputRef}
                    className="d-none"
                    accept="image/*"
                    onChange={(e) => handleFile(e.target.files[0])}
                />

                {displayPreview ? (
                    <div className={styles.previewContainer}>
                        <img src={displayPreview} alt="Preview" className={styles.uploadPreview} />
                        <div className={styles.previewOverlay}>
                            <div className={styles.previewIcon}>
                                <Upload size={20} />
                                <span>Change Image</span>
                            </div>
                        </div>
                        <button 
                            type="button" 
                            className={styles.clearImageBtn}
                            onClick={clearSelection}
                            title="Remove image"
                        >
                            <X size={16} />
                        </button>
                    </div>
                ) : (
                    <div className={styles.dropZoneContent}>
                        <div className={styles.uploadIconCircle}>
                            <ImageIcon size={24} />
                        </div>
                        <div className={styles.dropZoneText}>
                            <p className={styles.mainText}>Click or drag image to upload</p>
                            <p className={styles.subText}>PNG, JPG or WEBP (Max. 5MB)</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageUpload;
