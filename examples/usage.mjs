import { photosThatFit, storageMB, photosToRemove } from '../src/photo-storage.mjs';

console.log('Photos that fit in 1 GB at 3 MB each:', photosThatFit(1, 3));
console.log('Storage for 250 photos at 4 MB each:', storageMB(250, 4), 'MB');
console.log('Photos to remove for 1 GB at 3 MB each:', photosToRemove(1, 3));
