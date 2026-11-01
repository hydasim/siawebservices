import React, { useEffect, useCallback } from 'react';
import { ProjectData, PROJECTS } from '../data/content';

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
  onNavigate?: (project: ProjectData) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onNavigate,
}) => {
  const handlePrev = useCallback(() => {
    if (!project) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
    if (currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    onNavigate?.(PROJECTS[prevIdx]);
  }, [project, onNavigate]);

  const handleNext = useCallback(() => {
    if (!project) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
    if (currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % PROJECTS.length;
    onNavigate?.(PROJECTS[nextIdx]);
  }, [project, onNavigate]);

  // Close on Escape, Navigate on Arrow keys
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose, handlePrev, handleNext]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 md:p-8 cursor-pointer animate-in fade-in duration-200 select-none"
      role="dialog"
      aria-modal="true"
    >
      {/* Whole proper image displayed uncropped with no text and no close button */}
      <img
        src={project.image}
        alt=""
        className="max-h-[92vh] max-w-[94vw] w-auto h-auto object-contain rounded-md shadow-2xl pointer-events-auto"
      />
    </div>
  );
};

export default ProjectModal;
