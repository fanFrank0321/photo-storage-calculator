# Photo storage calculator

How many photos fit in 1 GB? At 3 MB per photo, 333 fit. If you want to free up 1 GB, you need an estimated 334 photos. The extra photo matters because 333 × 3 MB adds up to 999 MB.

This JavaScript calculator uses the same three estimates as Go Cleaner's photo storage tool. [Try the calculator on Go Cleaner](https://www.thetopcleaner.com/tools/photo-storage-calculator/?utm_source=github&utm_medium=referral&utm_campaign=go_cleaner_android_cleanup&utm_content=photo_storage_readme) or run the examples locally with Node.js.

## Try the offline demo

Adjust the average photo size to compare how many whole photos fit in 1 GB with how many would free at least 1 GB.

Open [How many photos make up 1 GB?](examples/one-gigabyte.html) on GitHub, choose **Download raw file**, then open the saved HTML file in a browser. The file contains the calculator code and works offline. The link to Go Cleaner needs an internet connection.

## Run it locally

Use Node.js 22 or later. There are no dependencies to install.

~~~sh
node examples/usage.mjs
node --test
~~~

## Use it in JavaScript

Import the functions from the source file. Pass storage in GB and average photo size in MB.

~~~js
import { photosThatFit, storageMB, photosToRemove } from './src/photo-storage.mjs';

photosThatFit(1, 3);    // 333 photos
storageMB(250, 4);      // 1,000 MB
photosToRemove(1, 3);   // 334 photos
~~~

## Choose an average photo size

Pick a few photos from the group you want to review. Check each file's size in your gallery or file manager. If three photos take up 2, 4 and 6 MB, their average is 4 MB. At that size, 250 photos add up to about 1 GB.

Use a separate average for screenshots if they're much smaller than your camera photos. If you can see the actual size of a selection, use that figure before deciding what to delete.

## Units and limits

- 1 GB equals 1,000 MB. The calculator rounds down for available space and up for a cleanup target.
- Use finite numbers. Storage and photo counts must be nonnegative. Counts must be safe integers and the average must be at least 0.001 MB.
- Invalid inputs and results outside the safe numeric range throw a RangeError.
- The functions only use the numbers you enter. They never read, upload or delete photos. Actual space recovered depends on the files and whether your device keeps deleted items in the trash.

## Project files

- [Calculator functions](src/photo-storage.mjs)
- [Runnable examples](examples/usage.mjs)
- [Tests](test/photo-storage.test.mjs)

## License

[MIT License](LICENSE)
