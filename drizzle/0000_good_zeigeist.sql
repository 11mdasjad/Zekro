CREATE TABLE `enquiries` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`company` text NOT NULL,
	`phone` text NOT NULL,
	`email` text NOT NULL,
	`location` text NOT NULL,
	`category` text NOT NULL,
	`project_type` text NOT NULL,
	`message` text NOT NULL,
	`created_at` integer NOT NULL
);
