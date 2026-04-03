-- Add show_on_home column to projects table
ALTER TABLE projects 
ADD COLUMN IF NOT EXISTS show_on_home BOOLEAN DEFAULT false;

-- Add link and source_code columns if they don't exist (just in case)
ALTER TABLE projects 
ADD COLUMN IF NOT EXISTS link TEXT,
ADD COLUMN IF NOT EXISTS source_code TEXT;
