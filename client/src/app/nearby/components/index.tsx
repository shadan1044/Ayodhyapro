import React, { useState } from 'react';
import ImageListItem from '@mui/material/ImageListItem';
import useMediaQuery from '@mui/material/useMediaQuery';
import Box from '@mui/material/Box';
import ImageList from '@mui/material/ImageList';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

interface MasonryImageListProps {
    itemData: string[];
}

export default function MasonryImageList({ itemData }: MasonryImageListProps) {
    const isMobile = useMediaQuery('(max-width:600px)');
    const isTablet = useMediaQuery('(max-width:900px)');
    const [loadedImages, setLoadedImages] = useState<string[]>([]);
    const [popupIndex, setPopupIndex] = useState<number | null>(null);

    const handleImageLoad = (item: string) => {
        setLoadedImages((prevLoadedImages) => [...prevLoadedImages, item]);
    };

    const handleImageError = (item: string) => {
        setLoadedImages((prevLoadedImages) => prevLoadedImages.filter((img) => img !== item));
    };

    const openPopup = (index: number) => {
        setPopupIndex(index);
    };

    const closePopup = () => {
        setPopupIndex(null);
    };

    const showPrevious = () => {
        if (popupIndex !== null) {
            setPopupIndex((prevIndex) => (prevIndex === 0 ? itemData.length - 1 : prevIndex! - 1));
        }
    };

    const showNext = () => {
        if (popupIndex !== null) {
            setPopupIndex((prevIndex) => (prevIndex === itemData.length - 1 ? 0 : prevIndex! + 1));
        }
    };

    const handleOverlayClick = (event: React.MouseEvent) => {
        if (event.target === event.currentTarget) {
            closePopup();
        }
    };

    return (
        <Box sx={{ width: '100%', height: 'auto' }} className="mx-auto overflow-hidden mt-[18px]">
            <ImageList
                variant="masonry"
                cols={isMobile ? 2 : isTablet ? 3 : 4}
                gap={8}
            >
                {itemData.map((item, index) => (
                    loadedImages.includes(item) ? (
                        <ImageListItem key={item}>
                            <img
                                srcSet={`${item}?w=248&fit=crop&auto=format&dpr=2 2x`}
                                src={`${item}?w=248&fit=crop&auto=format`}
                                alt="Image of the place"
                                loading="lazy"
                                style={{ borderRadius: '8px', cursor: 'pointer' }}
                                onLoad={() => handleImageLoad(item)}
                                onError={() => handleImageError(item)}
                                onClick={() => openPopup(index)}
                            />
                        </ImageListItem>
                    ) : (
                        <img
                            key={item}
                            src={`${item}?w=248&fit=crop&auto=format`}
                            alt="Image of the place"
                            style={{ display: 'none' }}
                            onLoad={() => handleImageLoad(item)}
                            onError={() => handleImageError(item)}
                        />
                    )
                ))}
            </ImageList>

            {/* Popup */}
            {popupIndex !== null && (
                <Box
                    sx={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 1300,
                    }}
                    onClick={handleOverlayClick} // Close popup when clicking outside the image
                >
                    <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        {/* Close Button */}
                        <IconButton
                            onClick={closePopup}
                            sx={{
                                position: 'absolute',
                                top: 16,
                                right: 16,
                                color: 'white',
                            }}
                        >
                            <CloseIcon />
                        </IconButton>

                        {/* Previous Button */}
                        <IconButton
                            onClick={showPrevious}
                            sx={{
                                position: 'absolute',
                                left: 16,
                                color: 'white',
                            }}
                        >
                            <ArrowBackIosIcon />
                        </IconButton>

                        {/* Image */}
                        <img
                            src={itemData[popupIndex]}
                            alt="Popup"
                            style={{ maxHeight: '90vh', maxWidth: '90vw', borderRadius: '8px' }}
                        />

                        {/* Next Button */}
                        <IconButton
                            onClick={showNext}
                            sx={{
                                position: 'absolute',
                                right: 16,
                                color: 'white',
                            }}
                        >
                            <ArrowForwardIosIcon />
                        </IconButton>
                    </Box>
                </Box>
            )}
        </Box>
    );
}
