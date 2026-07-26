---
description: How to run and test the AetherLens React gallery locally
---

This workflow guides you through running the Vite React application and testing its dynamic functionalities.

### Interactive Steps

// turbo
1. Start the Vite local server by running the dev runner in your terminal:
   ```bash
   npm run dev
   ```

2. Open the browser to the application address shown in the output terminal:
   ```
   http://localhost:5173/
   ```

3. Interact with the application:
   - **Search**: Use the search bar to query images by title or description text keywords in real-time.
   - **Filter**: Click category tags (All, Space, Tech, Nature, Architecture) to display filtered subsets.
   - **Add New Image**: Click the "Add New Image" button to reveal the dynamic inputs drawer. Enter metadata, click "Push To Array", and see the new card render instantly in the grid.
   - **Detail Modal**: Click on any card to view detailed parameters (e.g. resolution size, exact capture dates) and click "Like Image" to dynamically bump like counters.
