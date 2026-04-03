# Gemini AI Integration Plan

This plan outlines the steps to integrate Google's Gemini AI into the admin panel for dashboard analysis, chatbot functionality, content assistance, and achievement extraction.

## Goal Description

Integrate Gemini AI to enhance the admin experience by providing:

1.  **Dashboard Analysis**: AI-driven insights on site performance.
2.  **Admin Chatbot**: A dedicated page to chat with Gemini about the project.
3.  **Content Assistance**: AI tools in the blog and project editors for paraphrasing and typo checking.
4.  **Achievement Extraction**: Auto-fill achievement forms from uploaded files.
5.  **Image Generation**: (Note: Gemini API primarily handles text/multimodal. We will implement the UI and a text-to-image hook, potentially using a placeholder or a different service if Gemini doesn't support direct image generation in this context, but we will focus on the requested features).

## User Review Required

> [!NOTE]
> Gemini API Key is already present in `.env.local` as `GEMINI_API_KEY`.
> Image generation via Gemini API (Imagen) might require specific access or a different endpoint. We will implement the UI and backend logic, but actual generation might depend on model availability.

## Proposed Changes

### 1. Backend Setup

#### [NEW] [lib/gemini.ts](file:///d:/big project/project/lib/gemini.ts)

- Helper function to initialize Gemini client.
- Functions for `chat`, `analyzeText`, `analyzeImage`.

### 2. Database Schema

#### [MODIFY] [Supabase]

- Create `admin_chat_history` table to save chatbot conversations.
  - `id` (uuid, pk)
  - `role` (user/model)
  - `content` (text)
  - `created_at` (timestamp)

### 3. API Routes

#### [NEW] [app/api/ai/chat/route.ts](file:///d:/big project/project/app/api/ai/chat/route.ts)

- Handle chat messages, save to DB, get response from Gemini.

#### [NEW] [app/api/ai/analyze/route.ts](file:///d:/big project/project/app/api/ai/analyze/route.ts)

- Analyze dashboard stats.

#### [NEW] [app/api/ai/generate-text/route.ts](file:///d:/big project/project/app/api/ai/generate-text/route.ts)

- Handle paraphrasing, typo checking, and description generation.

#### [NEW] [app/api/ai/extract-achievement/route.ts](file:///d:/big project/project/app/api/ai/extract-achievement/route.ts)

- Analyze uploaded image/file to extract achievement details.

### 4. Frontend Components

#### [MODIFY] [app/admin/page.tsx](file:///d:/big project/project/app/admin/page.tsx)

- Add "AI Insights" section.

#### [NEW] [app/admin/chat/page.tsx](file:///d:/big project/project/app/admin/chat/page.tsx)

- Chat interface with history.

#### [MODIFY] [app/admin/blogs/components/BlogPostForm.tsx](file:///d:/big project/project/app/admin/blogs/components/BlogPostForm.tsx)

- Add "AI Assist" toolbar/buttons.

#### [MODIFY] [app/admin/projects/components/ProjectForm.tsx](file:///d:/big project/project/app/admin/projects/components/ProjectForm.tsx)

- Add "AI Assist" for description.

#### [MODIFY] [app/admin/achievements/components/AchievementForm.tsx](file:///d:/big project/project/app/admin/achievements/components/AchievementForm.tsx)

- Add "Auto-fill from File" button.

#### [MODIFY] [app/admin/blogs/components/MediaUploadModal.tsx](file:///d:/big project/project/app/admin/blogs/components/MediaUploadModal.tsx)

- Add "Generate Image" tab (UI implementation).

## Verification Plan

1.  **Chatbot**: Send messages and verify responses + DB persistence.
2.  **Dashboard**: Check if insights load.
3.  **Editor**: Test paraphrasing and typo checking.
4.  **Achievement**: Upload a dummy certificate and verify auto-fill.
