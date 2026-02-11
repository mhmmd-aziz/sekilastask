-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 10, 2026 at 05:28 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sekilas_tugas`
--

-- --------------------------------------------------------

--
-- Table structure for table `activity_logs`
--

CREATE TABLE `activity_logs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `card_id` bigint(20) UNSIGNED DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `action` varchar(255) NOT NULL,
  `details` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `activity_logs`
--

INSERT INTO `activity_logs` (`id`, `card_id`, `user_id`, `action`, `details`, `created_at`, `updated_at`) VALUES
(22, 16, 1, 'created', '{\"msg\":\"Membuat tugas baru\"}', '2026-02-06 06:35:54', '2026-02-06 06:35:54'),
(23, 17, 1, 'created', '{\"msg\":\"Membuat tugas baru\"}', '2026-02-06 06:36:21', '2026-02-06 06:36:21'),
(24, 18, 1, 'created', '{\"msg\":\"Membuat tugas baru\"}', '2026-02-06 06:53:32', '2026-02-06 06:53:32'),
(25, 18, 6, 'uploaded', '{\"file\":\"Formulir Pendaftaran Webinar KOMIT _Form Hello World to Hired_ Hack Your Way into Tech Intership_ (Jawaban) - Form Responses 1.pdf\"}', '2026-02-06 06:57:20', '2026-02-06 06:57:20'),
(26, 18, 1, 'moved', '{\"msg\":\"Geser ke finish. PIC: aziz\"}', '2026-02-06 06:58:30', '2026-02-06 06:58:30'),
(27, 18, 1, 'moved', '{\"msg\":\"Geser ke sfds. PIC: aziz\"}', '2026-02-06 06:58:35', '2026-02-06 06:58:35'),
(28, 19, 1, 'created', '{\"msg\":\"Membuat tugas baru\"}', '2026-02-06 06:58:50', '2026-02-06 06:58:50'),
(29, 18, 1, 'moved', '{\"msg\":\"Geser ke finish. PIC: aziz\"}', '2026-02-06 06:58:56', '2026-02-06 06:58:56'),
(30, 16, 1, 'moved', '{\"msg\":\"Geser ke final. PIC: aziz\"}', '2026-02-06 07:06:54', '2026-02-06 07:06:54'),
(31, 16, 1, 'moved', '{\"msg\":\"Geser ke kontent. PIC: aziz\"}', '2026-02-06 07:06:55', '2026-02-06 07:06:55'),
(43, 16, 6, 'uploaded', '{\"file\":\"ttd_ketua.png\"}', '2026-02-07 05:43:34', '2026-02-07 05:43:34'),
(44, 16, 1, 'moved', '{\"msg\":\"Geser ke final. PIC: aziz\"}', '2026-02-07 06:14:28', '2026-02-07 06:14:28'),
(45, 16, 1, 'moved', '{\"msg\":\"Geser ke kontent. PIC: aziz\"}', '2026-02-07 06:14:50', '2026-02-07 06:14:50'),
(46, 16, 1, 'moved', '{\"msg\":\"Geser ke final. PIC: aziz\"}', '2026-02-07 06:14:54', '2026-02-07 06:14:54'),
(47, 16, 1, 'moved', '{\"msg\":\"Geser ke kontent. PIC: aziz\"}', '2026-02-07 06:14:59', '2026-02-07 06:14:59'),
(48, 16, 1, 'moved', '{\"msg\":\"Geser ke final. PIC: aziz\"}', '2026-02-07 06:15:02', '2026-02-07 06:15:02'),
(49, 16, 1, 'moved', '{\"msg\":\"Geser ke kontent. PIC: aziz\"}', '2026-02-07 06:15:33', '2026-02-07 06:15:33'),
(50, 17, 1, 'moved', '{\"msg\":\"Geser ke sfds. PIC: Test User\"}', '2026-02-07 06:21:35', '2026-02-07 06:21:35'),
(51, 16, 1, 'moved', '{\"msg\":\"Geser ke sfds. PIC: aziz\"}', '2026-02-07 06:21:39', '2026-02-07 06:21:39'),
(52, 16, 1, 'moved', '{\"msg\":\"Geser ke finish. PIC: aziz\"}', '2026-02-07 06:21:42', '2026-02-07 06:21:42'),
(53, 17, 1, 'moved', '{\"msg\":\"Geser ke finish. PIC: Test User\"}', '2026-02-07 06:21:45', '2026-02-07 06:21:45'),
(54, 23, 1, 'created', '{\"msg\":\"Membuat tugas baru\"}', '2026-02-08 04:16:05', '2026-02-08 04:16:05'),
(55, 23, 6, 'submitted', '{\"msg\":\"Menyerahkan pekerjaan. Menunggu review.\"}', '2026-02-08 04:32:46', '2026-02-08 04:32:46'),
(56, 23, 6, 'submitted', '{\"msg\":\"Pekerjaan Anda diserahkan. Menunggu rekan lain selesai.\"}', '2026-02-08 05:01:20', '2026-02-08 05:01:20'),
(57, 23, 5, 'uploaded', '{\"file\":\"laporan-dashboard-2026-02-08.pdf\"}', '2026-02-08 05:14:56', '2026-02-08 05:14:56'),
(58, 23, 5, 'submitted', '{\"msg\":\"Semua assignee telah menyerahkan pekerjaan. Menunggu review Admin.\"}', '2026-02-08 05:15:37', '2026-02-08 05:15:37'),
(59, 23, 1, 'rejected', '{\"msg\":\"Revisi: d\"}', '2026-02-08 05:16:41', '2026-02-08 05:16:41'),
(60, 23, 5, 'submitted', '{\"msg\":\"Pekerjaan Anda diserahkan. Menunggu rekan lain selesai.\"}', '2026-02-08 05:17:17', '2026-02-08 05:17:17'),
(61, 23, 6, 'submitted', '{\"msg\":\"Semua assignee telah menyerahkan pekerjaan. Menunggu review Admin.\"}', '2026-02-08 05:17:52', '2026-02-08 05:17:52'),
(62, 23, 1, 'moved', '{\"msg\":\"Geser ke posting. PIC Sekarang: Test User, Budi (Reviewer)\"}', '2026-02-08 05:20:23', '2026-02-08 05:20:23'),
(63, 23, 2, 'uploaded', '{\"file\":\"laporan-dashboard-2026-02-08 (1).xlsx\"}', '2026-02-08 05:25:32', '2026-02-08 05:25:32'),
(64, 23, 4, 'uploaded', '{\"file\":\"pnl.png\"}', '2026-02-08 05:25:56', '2026-02-08 05:25:56'),
(65, 23, 4, 'submitted', '{\"msg\":\"Pekerjaan Anda diserahkan. Menunggu rekan lain selesai.\"}', '2026-02-08 05:26:02', '2026-02-08 05:26:02'),
(66, 23, 2, 'submitted', '{\"msg\":\"Semua assignee telah menyerahkan pekerjaan. Menunggu review Admin.\"}', '2026-02-08 05:26:07', '2026-02-08 05:26:07'),
(67, 16, 6, 'completed_step', '{\"msg\":\"Project Selesai: aziz\"}', '2026-02-08 06:36:08', '2026-02-08 06:36:08'),
(68, 17, 2, 'completed_step', '{\"msg\":\"Project Selesai: aziz\"}', '2026-02-08 06:36:08', '2026-02-08 06:36:08'),
(69, 18, 6, 'completed_step', '{\"msg\":\"Project Selesai: aziz\"}', '2026-02-08 06:36:08', '2026-02-08 06:36:08'),
(70, 19, 2, 'completed_step', '{\"msg\":\"Project Selesai: aziz\"}', '2026-02-08 06:36:08', '2026-02-08 06:36:08'),
(71, 24, 1, 'created', '{\"msg\":\"Membuat tugas baru\"}', '2026-02-08 12:29:54', '2026-02-08 12:29:54'),
(72, 24, 6, 'submitted', '{\"msg\":\"Semua assignee telah menyerahkan pekerjaan. Menunggu review Admin.\"}', '2026-02-08 12:30:34', '2026-02-08 12:30:34'),
(73, 24, 1, 'completed_step', '{\"msg\":\"Project Selesai: sdas\"}', '2026-02-08 12:31:13', '2026-02-08 12:31:13'),
(74, 24, 6, 'completed_step', '{\"msg\":\"Project Selesai: sdas\"}', '2026-02-08 12:31:13', '2026-02-08 12:31:13'),
(75, 24, 6, 'uploaded', '{\"file\":\"laporan-dashboard-2026-02-08 (1).xlsx\"}', '2026-02-08 13:34:26', '2026-02-08 13:34:26'),
(76, 23, 2, 'completed_step', '{\"msg\":\"Menyelesaikan tahap posting\"}', '2026-02-09 03:31:23', '2026-02-09 03:31:23'),
(77, 23, 4, 'completed_step', '{\"msg\":\"Menyelesaikan tahap posting\"}', '2026-02-09 03:31:23', '2026-02-09 03:31:23'),
(78, 23, 1, 'moved', '{\"msg\":\"Geser ke final. PIC Sekarang: aziz\"}', '2026-02-09 03:31:23', '2026-02-09 03:31:23'),
(79, 23, 6, 'completed_step', '{\"msg\":\"Menyelesaikan tahap final\"}', '2026-02-09 03:36:30', '2026-02-09 03:36:30'),
(80, 23, 1, 'moved', '{\"msg\":\"Geser ke posting. PIC Sekarang: Test User, Budi (Reviewer)\"}', '2026-02-09 03:36:30', '2026-02-09 03:36:30'),
(81, 23, 2, 'completed_step', '{\"msg\":\"Menyelesaikan tahap posting\"}', '2026-02-09 03:36:38', '2026-02-09 03:36:38'),
(82, 23, 4, 'completed_step', '{\"msg\":\"Menyelesaikan tahap posting\"}', '2026-02-09 03:36:38', '2026-02-09 03:36:38'),
(83, 23, 1, 'moved', '{\"msg\":\"Geser ke final. PIC Sekarang: aziz\"}', '2026-02-09 03:36:38', '2026-02-09 03:36:38'),
(84, 23, 6, 'completed_step', '{\"msg\":\"Menyelesaikan tahap final\"}', '2026-02-09 03:52:35', '2026-02-09 03:52:35'),
(85, 23, 1, 'moved', '{\"msg\":\"Geser ke posting. PIC Sekarang: Test User, Budi (Reviewer)\"}', '2026-02-09 03:52:35', '2026-02-09 03:52:35'),
(86, 23, 2, 'completed_step', '{\"msg\":\"Menyelesaikan tahap posting\"}', '2026-02-09 03:52:42', '2026-02-09 03:52:42'),
(87, 23, 4, 'completed_step', '{\"msg\":\"Menyelesaikan tahap posting\"}', '2026-02-09 03:52:42', '2026-02-09 03:52:42'),
(88, 23, 1, 'moved', '{\"msg\":\"Geser ke final. PIC Sekarang: aziz\"}', '2026-02-09 03:52:42', '2026-02-09 03:52:42'),
(89, 23, 6, 'completed_step', '{\"msg\":\"Menyelesaikan tahap final\"}', '2026-02-09 03:55:35', '2026-02-09 03:55:35'),
(90, 23, 1, 'moved', '{\"msg\":\"Geser ke posting. PIC Sekarang: Test User, Budi (Reviewer)\"}', '2026-02-09 03:55:35', '2026-02-09 03:55:35'),
(91, 23, 2, 'completed_step', '{\"msg\":\"Menyelesaikan tahap posting\"}', '2026-02-09 03:55:39', '2026-02-09 03:55:39'),
(92, 23, 4, 'completed_step', '{\"msg\":\"Menyelesaikan tahap posting\"}', '2026-02-09 03:55:39', '2026-02-09 03:55:39'),
(93, 23, 1, 'moved', '{\"msg\":\"Geser ke final. PIC Sekarang: aziz\"}', '2026-02-09 03:55:39', '2026-02-09 03:55:39'),
(94, 23, 6, 'submitted', '{\"msg\":\"Semua assignee telah menyerahkan pekerjaan. Menunggu review Admin.\"}', '2026-02-09 03:59:15', '2026-02-09 03:59:15');

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cards`
--

CREATE TABLE `cards` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` char(36) NOT NULL,
  `task_id` bigint(20) UNSIGNED NOT NULL,
  `step_id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `due_date` date DEFAULT NULL,
  `description` text DEFAULT NULL,
  `ref_link` varchar(255) DEFAULT NULL,
  `result_link` varchar(255) DEFAULT NULL,
  `revision_notes` text DEFAULT NULL,
  `assignee_id` bigint(20) UNSIGNED DEFAULT NULL,
  `status` enum('in_progress','pending_approval','completed','rejected') NOT NULL DEFAULT 'in_progress',
  `start_date` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cards`
--

INSERT INTO `cards` (`id`, `uuid`, `task_id`, `step_id`, `title`, `due_date`, `description`, `ref_link`, `result_link`, `revision_notes`, `assignee_id`, `status`, `start_date`, `created_at`, `updated_at`) VALUES
(16, '0c688269-33b2-4059-9c4a-739911456e30', 9, 30, 'edit', '2026-02-12', 'asada', 'http://localhost:8000/tasks/9', 'https://script.google.com/home/projects/1xvT1VQ5O0hMUv344DXdxLmTtKyRy5TgqmZxR1tiBkyggDMjZW13c45zO/edit', NULL, 6, 'completed', NULL, '2026-02-06 06:35:54', '2026-02-08 06:36:08'),
(17, 'b70dc681-1f96-4f93-b792-f991a390ce2c', 9, 30, 'final', '2026-02-14', NULL, NULL, NULL, NULL, 2, 'completed', NULL, '2026-02-06 06:36:21', '2026-02-08 06:36:08'),
(18, '628a4ce0-cdba-4ca7-8b29-0c86ccc193d0', 9, 30, 'lilu', '2026-02-20', NULL, NULL, 'http://localhost:8000/tasks/9', NULL, 6, 'completed', NULL, '2026-02-06 06:53:32', '2026-02-08 06:36:08'),
(19, 'ef43a8ef-9bef-43b8-ae6c-e8f16e3f27ee', 9, 30, 'done', '2026-02-28', NULL, NULL, NULL, NULL, 2, 'completed', NULL, '2026-02-06 06:58:50', '2026-02-08 06:36:08'),
(23, 'e904fb76-d89b-4e7d-bcd0-0e395576183c', 15, 40, 'video', '2026-02-10', NULL, NULL, 'MENUNGGU REVIEW: Tugas ini sedang diperiksa oleh Admin.', NULL, 6, 'pending_approval', '2026-02-08', '2026-02-08 04:16:05', '2026-02-09 03:59:15'),
(24, 'e0bdc8cb-d83e-4a79-8d9a-c2042a388223', 12, 39, 'gsdksn', '2026-02-10', NULL, NULL, 'http://localhost:8000/tasks/5980fca6-8168-4935-b9a0-f59dec8e9928', NULL, 6, 'completed', '2026-02-08', '2026-02-08 12:29:54', '2026-02-08 13:34:23'),
(25, '019c422e-e27c-71de-bfd0-07b9aa777738', 18, 41, 'Test Card qZe30', NULL, NULL, NULL, NULL, NULL, NULL, 'in_progress', NULL, '2026-02-09 04:34:54', '2026-02-09 04:34:54');

-- --------------------------------------------------------

--
-- Table structure for table `card_assignments`
--

CREATE TABLE `card_assignments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `card_id` bigint(20) UNSIGNED NOT NULL,
  `step_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `due_date` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `card_users`
--

CREATE TABLE `card_users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `card_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `status` enum('in_progress','submitted','approved','rejected') NOT NULL DEFAULT 'in_progress',
  `completed_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `card_users`
--

INSERT INTO `card_users` (`id`, `card_id`, `user_id`, `status`, `completed_at`, `created_at`, `updated_at`) VALUES
(5, 24, 6, 'approved', '2026-02-08 13:35:25', '2026-02-08 12:29:54', '2026-02-08 13:35:25'),
(15, 23, 6, 'submitted', '2026-02-09 03:59:14', '2026-02-09 03:55:39', '2026-02-09 03:59:14');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `jobs`
--

INSERT INTO `jobs` (`id`, `queue`, `payload`, `attempts`, `reserved_at`, `available_at`, `created_at`) VALUES
(17, 'default', '{\"uuid\":\"d1411fbb-e94c-4bea-80d9-1da48bc88c5e\",\"displayName\":\"App\\\\Jobs\\\\BackupUploadsJob\",\"job\":\"Illuminate\\\\Queue\\\\CallQueuedHandler@call\",\"maxTries\":null,\"maxExceptions\":null,\"failOnTimeout\":false,\"backoff\":null,\"timeout\":null,\"retryUntil\":null,\"data\":{\"commandName\":\"App\\\\Jobs\\\\BackupUploadsJob\",\"command\":\"O:25:\\\"App\\\\Jobs\\\\BackupUploadsJob\\\":0:{}\"},\"createdAt\":1770553683,\"delay\":null}', 0, NULL, 1770553683, 1770553683),
(18, 'default', '{\"uuid\":\"183d0be2-9f97-4177-a4d7-ba4dcd425e5f\",\"displayName\":\"App\\\\Jobs\\\\CleanupUploadsJob\",\"job\":\"Illuminate\\\\Queue\\\\CallQueuedHandler@call\",\"maxTries\":null,\"maxExceptions\":null,\"failOnTimeout\":false,\"backoff\":null,\"timeout\":null,\"retryUntil\":null,\"data\":{\"commandName\":\"App\\\\Jobs\\\\CleanupUploadsJob\",\"command\":\"O:26:\\\"App\\\\Jobs\\\\CleanupUploadsJob\\\":0:{}\"},\"createdAt\":1770553683,\"delay\":null}', 0, NULL, 1770553683, 1770553683),
(19, 'default', '{\"uuid\":\"a259250a-c95d-4ac9-b9c8-8ac689a3c3e2\",\"displayName\":\"App\\\\Jobs\\\\BackupUploadsJob\",\"job\":\"Illuminate\\\\Queue\\\\CallQueuedHandler@call\",\"maxTries\":null,\"maxExceptions\":null,\"failOnTimeout\":false,\"backoff\":null,\"timeout\":null,\"retryUntil\":null,\"data\":{\"commandName\":\"App\\\\Jobs\\\\BackupUploadsJob\",\"command\":\"O:25:\\\"App\\\\Jobs\\\\BackupUploadsJob\\\":0:{}\"},\"createdAt\":1770554558,\"delay\":null}', 0, NULL, 1770554558, 1770554558),
(20, 'default', '{\"uuid\":\"fdb2586c-9c61-4520-988a-570040764bfe\",\"displayName\":\"App\\\\Jobs\\\\CleanupUploadsJob\",\"job\":\"Illuminate\\\\Queue\\\\CallQueuedHandler@call\",\"maxTries\":null,\"maxExceptions\":null,\"failOnTimeout\":false,\"backoff\":null,\"timeout\":null,\"retryUntil\":null,\"data\":{\"commandName\":\"App\\\\Jobs\\\\CleanupUploadsJob\",\"command\":\"O:26:\\\"App\\\\Jobs\\\\CleanupUploadsJob\\\":0:{}\"},\"createdAt\":1770554558,\"delay\":null}', 0, NULL, 1770554558, 1770554558),
(21, 'default', '{\"uuid\":\"9f5c8e1c-41e1-430d-8b82-03f00e4308cb\",\"displayName\":\"App\\\\Jobs\\\\BackupUploadsJob\",\"job\":\"Illuminate\\\\Queue\\\\CallQueuedHandler@call\",\"maxTries\":null,\"maxExceptions\":null,\"failOnTimeout\":false,\"backoff\":null,\"timeout\":null,\"retryUntil\":null,\"data\":{\"commandName\":\"App\\\\Jobs\\\\BackupUploadsJob\",\"command\":\"O:25:\\\"App\\\\Jobs\\\\BackupUploadsJob\\\":0:{}\"},\"createdAt\":1770555397,\"delay\":null}', 0, NULL, 1770555397, 1770555397),
(22, 'default', '{\"uuid\":\"7210a77d-a12a-4537-aaa5-e66e27a872c0\",\"displayName\":\"App\\\\Jobs\\\\CleanupUploadsJob\",\"job\":\"Illuminate\\\\Queue\\\\CallQueuedHandler@call\",\"maxTries\":null,\"maxExceptions\":null,\"failOnTimeout\":false,\"backoff\":null,\"timeout\":null,\"retryUntil\":null,\"data\":{\"commandName\":\"App\\\\Jobs\\\\CleanupUploadsJob\",\"command\":\"O:26:\\\"App\\\\Jobs\\\\CleanupUploadsJob\\\":0:{}\"},\"createdAt\":1770555397,\"delay\":null}', 0, NULL, 1770555397, 1770555397);

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_02_04_091713_create_tasks_table', 1),
(5, '2026_02_04_091714_create_steps_table', 1),
(6, '2026_02_04_091715_create_cards_table', 1),
(7, '2026_02_04_091716_create_step_user_folders_table', 1),
(8, '2026_02_04_091716_create_uploads_table', 1),
(9, '2026_02_04_091717_create_activity_logs_table', 1),
(10, '2026_02_04_134144_add_due_date_to_cards_table', 1),
(11, '2026_02_04_140119_add_details_to_cards_table', 1),
(12, '2026_02_04_143158_add_revision_notes_to_cards', 2),
(13, '2026_02_05_040317_create_card_assignments_table', 3),
(14, '2026_02_05_061846_add_default_assignee_to_steps_table', 4),
(15, '2026_02_05_062816_add_deadline_days_to_steps_table', 5),
(16, '2026_02_05_063300_add_default_days_to_steps_table', 6),
(17, '2026_02_06_141255_create_step_assignees_table', 7),
(18, '2026_02_06_150804_add_start_date_to_cards_table', 8),
(19, '2026_02_06_182508_add_deadline_and_status_to_tasks_table', 9),
(20, '2026_02_06_192053_add_avatar_to_users_table', 10),
(21, '2026_02_07_045028_add_backup_columns_to_uploads_table', 11),
(22, '2026_02_08_073106_create_card_users_table', 12),
(23, '2026_02_08_112841_add_status_to_cards_table', 13),
(24, '2026_02_08_114047_add_status_to_card_users_table', 14),
(25, '2026_02_08_192244_create_notifications_table', 15),
(26, '2026_02_08_195020_add_uuid_to_tasks_and_cards_table', 16),
(27, '2026_02_08_203944_add_expires_at_to_uploads_table', 17);

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` char(36) NOT NULL,
  `type` varchar(255) NOT NULL,
  `notifiable_type` varchar(255) NOT NULL,
  `notifiable_id` bigint(20) UNSIGNED NOT NULL,
  `data` text NOT NULL,
  `read_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `notifications`
--

INSERT INTO `notifications` (`id`, `type`, `notifiable_type`, `notifiable_id`, `data`, `read_at`, `created_at`, `updated_at`) VALUES
('043a4a40-dda3-4989-a68b-2130a9527423', 'App\\Notifications\\ProjectCompleted', 'App\\Models\\User', 6, '{\"type\":\"completed\",\"title\":\"Project Selesai: sdas\",\"message\":\"Project telah ditandai selesai oleh Super Admin. Kerja bagus!\",\"link\":\"http:\\/\\/localhost:8000\\/tasks\\/12\",\"project_id\":12,\"actor_id\":1,\"actor_name\":\"Super Admin\",\"created_at\":\"2026-02-08T19:31:13.050649Z\"}', '2026-02-08 12:31:22', '2026-02-08 12:31:13', '2026-02-08 12:31:22'),
('0ece0393-7975-4847-b773-3acdf3654339', 'App\\Notifications\\ProjectCompleted', 'App\\Models\\User', 6, '{\"type\":\"completed\",\"title\":\"Project Selesai: gaskannnn\",\"message\":\"Project telah ditandai selesai oleh Super Admin. Kerja bagus!\",\"link\":\"http:\\/\\/localhost:8000\\/tasks\\/5980fca6-8168-4935-b9a0-f59dec8e9928\",\"project_id\":12,\"actor_id\":1,\"actor_name\":\"Super Admin\",\"created_at\":\"2026-02-08T20:35:27.153129Z\"}', NULL, '2026-02-08 13:35:27', '2026-02-08 13:35:27'),
('2c2a2838-2483-4693-9c63-efb9f05e56ae', 'App\\Notifications\\CardMoved', 'App\\Models\\User', 6, '{\"type\":\"moved\",\"title\":\"Status Berubah: video\",\"message\":\"Kartu dipindahkan ke \'final\' oleh Super Admin\",\"link\":\"http:\\/\\/127.0.0.1:8000\\/tasks\\/19d69550-23d3-491e-8e12-2cfe814a288d\",\"card_id\":23,\"actor_id\":1,\"actor_name\":\"Super Admin\",\"created_at\":\"2026-02-09T10:36:38.056545Z\"}', NULL, '2026-02-09 03:36:38', '2026-02-09 03:36:38'),
('308a3b0e-9cc5-4850-8d67-04b9dc71b047', 'App\\Notifications\\CardMoved', 'App\\Models\\User', 6, '{\"type\":\"moved\",\"title\":\"Status Berubah: video\",\"message\":\"Kartu dipindahkan ke \'final\' oleh Super Admin\",\"link\":\"http:\\/\\/127.0.0.1:8000\\/tasks\\/19d69550-23d3-491e-8e12-2cfe814a288d\",\"card_id\":23,\"actor_id\":1,\"actor_name\":\"Super Admin\",\"created_at\":\"2026-02-09T10:55:39.793880Z\"}', NULL, '2026-02-09 03:55:39', '2026-02-09 03:55:39'),
('42589af2-c0da-43fb-aca5-04dd5535cca9', 'App\\Notifications\\CardMoved', 'App\\Models\\User', 6, '{\"type\":\"moved\",\"title\":\"Status Berubah: video\",\"message\":\"Kartu dipindahkan ke \'final\' oleh Super Admin\",\"link\":\"http:\\/\\/127.0.0.1:8000\\/tasks\\/19d69550-23d3-491e-8e12-2cfe814a288d\",\"card_id\":23,\"actor_id\":1,\"actor_name\":\"Super Admin\",\"created_at\":\"2026-02-09T10:31:23.609078Z\"}', NULL, '2026-02-09 03:31:23', '2026-02-09 03:31:23'),
('5065ef62-80af-416b-af80-1f706c55ec6c', 'App\\Notifications\\CardMoved', 'App\\Models\\User', 6, '{\"type\":\"moved\",\"title\":\"Status Berubah: video\",\"message\":\"Kartu dipindahkan ke \'final\' oleh Super Admin\",\"link\":\"http:\\/\\/127.0.0.1:8000\\/tasks\\/19d69550-23d3-491e-8e12-2cfe814a288d\",\"card_id\":23,\"actor_id\":1,\"actor_name\":\"Super Admin\",\"created_at\":\"2026-02-09T10:52:42.709789Z\"}', NULL, '2026-02-09 03:52:42', '2026-02-09 03:52:42'),
('56094e4d-b785-4d6e-a71a-42f75fadb5fb', 'App\\Notifications\\CardMoved', 'App\\Models\\User', 2, '{\"type\":\"moved\",\"title\":\"Status Berubah: video\",\"message\":\"Kartu dipindahkan ke \'posting\' oleh Super Admin\",\"link\":\"http:\\/\\/127.0.0.1:8000\\/tasks\\/19d69550-23d3-491e-8e12-2cfe814a288d\",\"card_id\":23,\"actor_id\":1,\"actor_name\":\"Super Admin\",\"created_at\":\"2026-02-09T10:55:35.603634Z\"}', NULL, '2026-02-09 03:55:35', '2026-02-09 03:55:35'),
('83a86393-f998-4e95-97d9-97601f72b18b', 'App\\Notifications\\CardMoved', 'App\\Models\\User', 4, '{\"type\":\"moved\",\"title\":\"Status Berubah: video\",\"message\":\"Kartu dipindahkan ke \'posting\' oleh Super Admin\",\"link\":\"http:\\/\\/127.0.0.1:8000\\/tasks\\/19d69550-23d3-491e-8e12-2cfe814a288d\",\"card_id\":23,\"actor_id\":1,\"actor_name\":\"Super Admin\",\"created_at\":\"2026-02-09T10:55:35.606599Z\"}', NULL, '2026-02-09 03:55:35', '2026-02-09 03:55:35'),
('864ecdc0-8ea2-4316-a34d-f54ad258545e', 'App\\Notifications\\CardMoved', 'App\\Models\\User', 4, '{\"type\":\"moved\",\"title\":\"Status Berubah: video\",\"message\":\"Kartu dipindahkan ke \'posting\' oleh Super Admin\",\"link\":\"http:\\/\\/127.0.0.1:8000\\/tasks\\/19d69550-23d3-491e-8e12-2cfe814a288d\",\"card_id\":23,\"actor_id\":1,\"actor_name\":\"Super Admin\",\"created_at\":\"2026-02-09T10:52:35.323895Z\"}', NULL, '2026-02-09 03:52:35', '2026-02-09 03:52:35'),
('b5ca3105-225d-4a60-bd3b-feaa4e1fde03', 'App\\Notifications\\CardMoved', 'App\\Models\\User', 4, '{\"type\":\"moved\",\"title\":\"Status Berubah: video\",\"message\":\"Kartu dipindahkan ke \'posting\' oleh Super Admin\",\"link\":\"http:\\/\\/127.0.0.1:8000\\/tasks\\/19d69550-23d3-491e-8e12-2cfe814a288d\",\"card_id\":23,\"actor_id\":1,\"actor_name\":\"Super Admin\",\"created_at\":\"2026-02-09T10:36:33.160451Z\"}', NULL, '2026-02-09 03:36:33', '2026-02-09 03:36:33'),
('dfc3b3bf-4fc1-4b8e-a16e-d225a6c2314e', 'App\\Notifications\\CardMoved', 'App\\Models\\User', 2, '{\"type\":\"moved\",\"title\":\"Status Berubah: video\",\"message\":\"Kartu dipindahkan ke \'posting\' oleh Super Admin\",\"link\":\"http:\\/\\/127.0.0.1:8000\\/tasks\\/19d69550-23d3-491e-8e12-2cfe814a288d\",\"card_id\":23,\"actor_id\":1,\"actor_name\":\"Super Admin\",\"created_at\":\"2026-02-09T10:52:35.320676Z\"}', NULL, '2026-02-09 03:52:35', '2026-02-09 03:52:35'),
('e3c07d41-d687-420b-b643-5f0642afe091', 'App\\Notifications\\TaskAssigned', 'App\\Models\\User', 6, '{\"type\":\"assigned\",\"title\":\"Tugas Baru: gsdksn\",\"message\":\"Anda ditugaskan oleh Super Admin di project sdas\",\"link\":\"http:\\/\\/localhost:8000\\/tasks\\/12\",\"card_id\":24,\"actor_id\":1,\"actor_name\":\"Super Admin\",\"created_at\":\"2026-02-08T19:29:56.159351Z\"}', '2026-02-08 12:30:09', '2026-02-08 12:29:56', '2026-02-08 12:30:09'),
('faa9f843-6885-45b4-9d4b-959ded429fb9', 'App\\Notifications\\CardMoved', 'App\\Models\\User', 2, '{\"type\":\"moved\",\"title\":\"Status Berubah: video\",\"message\":\"Kartu dipindahkan ke \'posting\' oleh Super Admin\",\"link\":\"http:\\/\\/127.0.0.1:8000\\/tasks\\/19d69550-23d3-491e-8e12-2cfe814a288d\",\"card_id\":23,\"actor_id\":1,\"actor_name\":\"Super Admin\",\"created_at\":\"2026-02-09T10:36:33.134965Z\"}', NULL, '2026-02-09 03:36:33', '2026-02-09 03:36:33');

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('b3XVaRKG9vReCSBVpAqaH9jlcu0NTjUzjomUo46w', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiNkprZ3NxcVA1cWRVeWUzUFhZSnlJRnVmblluY3oydzNmYTJqbjNEdSI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMCI7czo1OiJyb3V0ZSI7Tjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1770636937),
('R02ROqST1oCeziuNH4goGPxUDhY4dqGxLh47Trt1', 6, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36 Edg/144.0.0.0', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoiYzZYaGNmenFLVzFUVTlGWHZhV2RCNG1OdjJuTDk1WlhuSmRrSzR3SyI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMCI7czo1OiJyb3V0ZSI7Tjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319czo1MDoibG9naW5fd2ViXzU5YmEzNmFkZGMyYjJmOTQwMTU4MGYwMTRjN2Y1OGVhNGUzMDk4OWQiO2k6Njt9', 1770636955),
('rZtjkHDMP1YVw5w7hvoB7a6uKZgrbBsnGp4Oog4P', 1, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoiV2NyZTM5VlAwelZEcXlITjNEMjRhN0J4RU5mTzBYdVkzQjVqVThHcyI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6NjQ6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMC90YXNrcy8xOWQ2OTU1MC0yM2QzLTQ5MWUtOGUxMi0yY2ZlODE0YTI4OGQiO3M6NToicm91dGUiO3M6MTA6InRhc2tzLnNob3ciO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX1zOjUwOiJsb2dpbl93ZWJfNTliYTM2YWRkYzJiMmY5NDAxNTgwZjAxNGM3ZjU4ZWE0ZTMwOTg5ZCI7aToxO30=', 1770636968);

-- --------------------------------------------------------

--
-- Table structure for table `steps`
--

CREATE TABLE `steps` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `task_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `drive_folder_id` varchar(255) DEFAULT NULL,
  `sequence` int(11) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `default_assignee_id` bigint(20) UNSIGNED DEFAULT NULL,
  `deadline_days` int(11) DEFAULT NULL,
  `default_days` int(11) DEFAULT NULL COMMENT 'Durasi pengerjaan dalam hari'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `steps`
--

INSERT INTO `steps` (`id`, `task_id`, `name`, `drive_folder_id`, `sequence`, `created_at`, `updated_at`, `default_assignee_id`, `deadline_days`, `default_days`) VALUES
(27, 9, 'kontent', '1HEfZ5XrJBka6oaJBhIythHSjWfy6VrSv', 1, '2026-02-06 06:35:39', '2026-02-06 06:35:39', NULL, NULL, NULL),
(28, 9, 'final', '1QrcQFt9OXUMowDCv0sNfNM9X2bs9IZnz', 2, '2026-02-06 06:36:03', '2026-02-08 00:38:27', 2, NULL, NULL),
(29, 9, 'sfds', '1dLRDj5LcoJ2soGSJpjJasvxQBMlB-eZI', 3, '2026-02-06 06:53:20', '2026-02-06 06:53:20', NULL, NULL, NULL),
(30, 9, 'finish', '1Ucua7DjalX_PJiNDpr3OvPIvVd1FYfQV', 4, '2026-02-06 06:58:26', '2026-02-06 06:58:26', NULL, NULL, NULL),
(37, 15, 'Take kontent', 'local_step_1770548422', 1, '2026-02-08 04:00:22', '2026-02-08 04:14:02', 6, NULL, 3),
(38, 15, 'posting', 'local_step_1770553126', 2, '2026-02-08 05:18:46', '2026-02-08 05:18:46', 2, NULL, 2),
(39, 12, 'kontent', 'local_step_1770578968', 1, '2026-02-08 12:29:28', '2026-02-08 12:29:28', 6, NULL, 2),
(40, 15, 'final', 'local_step_1770633077', 3, '2026-02-09 03:31:17', '2026-02-09 03:31:17', 6, NULL, 1),
(41, 18, 'Test Step', NULL, 0, '2026-02-09 04:34:54', '2026-02-09 04:34:54', NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `step_assignees`
--

CREATE TABLE `step_assignees` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `step_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `step_assignees`
--

INSERT INTO `step_assignees` (`id`, `step_id`, `user_id`, `created_at`, `updated_at`) VALUES
(6, 28, 2, NULL, NULL),
(7, 28, 3, NULL, NULL),
(8, 28, 4, NULL, NULL),
(9, 37, 6, NULL, NULL),
(10, 37, 5, NULL, NULL),
(11, 38, 2, NULL, NULL),
(12, 38, 4, NULL, NULL),
(13, 39, 6, NULL, NULL),
(14, 40, 6, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `step_user_folders`
--

CREATE TABLE `step_user_folders` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `task_id` bigint(20) UNSIGNED NOT NULL,
  `step_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `drive_folder_id` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tasks`
--

CREATE TABLE `tasks` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` char(36) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `deadline` date DEFAULT NULL,
  `status` enum('active','completed','archived') NOT NULL DEFAULT 'active',
  `drive_folder_id` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `tasks`
--

INSERT INTO `tasks` (`id`, `uuid`, `name`, `description`, `deadline`, `status`, `drive_folder_id`, `created_at`, `updated_at`) VALUES
(9, '67b8459d-3b55-4169-aa7a-24d9ddb5c088', 'aziz', 'asasas', '2026-02-12', 'completed', '1eqg-LVoVzPPfObdMWeFeB2sDgAnDBE6i', '2026-02-06 06:35:28', '2026-02-08 13:12:54'),
(12, '5980fca6-8168-4935-b9a0-f59dec8e9928', 'gaskannnn', 'sas', '2026-02-13', 'completed', 'local_1770406890', '2026-02-06 12:41:30', '2026-02-08 13:35:25'),
(15, '19d69550-23d3-491e-8e12-2cfe814a288d', 'Dapu Mie BIng', NULL, '2026-02-21', 'active', 'local_1770548192', '2026-02-08 03:56:32', '2026-02-09 03:27:53'),
(16, '019c422e-043e-72bc-88aa-29b9006ecacb', 'Test Task OtkY7', NULL, NULL, 'active', NULL, '2026-02-09 04:33:57', '2026-02-09 04:33:57'),
(17, '019c422e-2ca4-733b-9aff-b64b0e7d5ce5', 'Test Task 0a8Hy', NULL, NULL, 'active', NULL, '2026-02-09 04:34:08', '2026-02-09 04:34:08'),
(18, '019c422e-e23d-7317-8a3a-18fff74fb1e3', 'Test Task cvVyy', NULL, NULL, 'active', NULL, '2026-02-09 04:34:54', '2026-02-09 04:34:54'),
(19, '019c422f-fd2e-7060-be1c-b280dcc62664', 'dasd', 'dasd', '2026-02-12', 'active', 'local_1770636967', '2026-02-09 04:36:07', '2026-02-09 04:36:07');

-- --------------------------------------------------------

--
-- Table structure for table `uploads`
--

CREATE TABLE `uploads` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `card_id` bigint(20) UNSIGNED NOT NULL,
  `step_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `file_name` varchar(255) NOT NULL,
  `drive_file_id` varchar(255) NOT NULL,
  `mime_type` varchar(255) DEFAULT NULL,
  `webViewLink` varchar(255) DEFAULT NULL,
  `version` int(11) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `is_backed_up` tinyint(1) NOT NULL DEFAULT 0,
  `backup_at` timestamp NULL DEFAULT NULL,
  `drive_web_view_link` varchar(255) DEFAULT NULL,
  `file_size` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `uploads`
--

INSERT INTO `uploads` (`id`, `card_id`, `step_id`, `user_id`, `file_name`, `drive_file_id`, `mime_type`, `webViewLink`, `version`, `created_at`, `expires_at`, `updated_at`, `is_backed_up`, `backup_at`, `drive_web_view_link`, `file_size`) VALUES
(1, 18, 29, 6, '1770386240_Formulir Pendaftaran Webinar KOMIT _Form Hello World to Hired_ Hack Your Way into Tech Intership_ (Jawaban) - Form Responses 1.pdf', '1jiDYggl17gf98rI0fouFt2E6vq2DdlIf', 'application/pdf', '/uploads/1770386240_Formulir Pendaftaran Webinar KOMIT _Form Hello World to Hired_ Hack Your Way into Tech Intership_ (Jawaban) - Form Responses 1.pdf', 1, '2026-02-06 06:57:20', '2026-02-13 06:57:20', '2026-02-07 05:32:45', 1, '2026-02-07 05:32:45', 'https://drive.google.com/file/d/1jiDYggl17gf98rI0fouFt2E6vq2DdlIf/view?usp=drivesdk', 24531),
(2, 16, 27, 6, '1770468214_ttd_ketua.png', '1o8W7crfAQhiehIi2ZHdrak_6cHOHLnx5', 'image/png', '/uploads/1770468214_ttd_ketua.png', 1, '2026-02-07 05:43:34', '2026-02-14 05:43:34', '2026-02-07 05:44:35', 1, '2026-02-07 05:44:35', 'https://drive.google.com/file/d/1o8W7crfAQhiehIi2ZHdrak_6cHOHLnx5/view?usp=drivesdk', 115332),
(3, 23, 37, 5, '1770552896_laporan-dashboard-2026-02-08.pdf', '1ZaZOxgmGDUikvwB8JIINImHfJwTKJcyd', 'application/pdf', '/uploads/1770552896_laporan-dashboard-2026-02-08.pdf', 1, '2026-02-08 05:14:56', '2026-02-15 05:14:56', '2026-02-08 06:13:39', 1, '2026-02-08 06:13:39', 'https://drive.google.com/file/d/1ZaZOxgmGDUikvwB8JIINImHfJwTKJcyd/view?usp=drivesdk', 3861),
(4, 23, 38, 2, '1770553532_laporan-dashboard-2026-02-08 (1).xlsx', '1i_7uTSTSjlmMJdmpuLwZmDewgRrwjpr_', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', '/uploads/1770553532_laporan-dashboard-2026-02-08 (1).xlsx', 1, '2026-02-08 05:25:32', '2026-02-15 05:25:32', '2026-02-08 06:13:46', 1, '2026-02-08 06:13:46', 'https://docs.google.com/spreadsheets/d/1i_7uTSTSjlmMJdmpuLwZmDewgRrwjpr_/edit?usp=drivesdk&ouid=101988876076415656593&rtpof=true&sd=true', 8879),
(6, 24, 39, 6, '1770582866_laporan-dashboard-2026-02-08 (1).xlsx', '1MdxnAUfaTLdWByM8fl_v2lD1meyarJFu', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', '/uploads/1770582866_laporan-dashboard-2026-02-08 (1).xlsx', 1, '2026-02-08 13:34:26', NULL, '2026-02-08 13:49:54', 1, '2026-02-08 13:49:54', 'https://docs.google.com/spreadsheets/d/1MdxnAUfaTLdWByM8fl_v2lD1meyarJFu/edit?usp=drivesdk&ouid=101988876076415656593&rtpof=true&sd=true', 8879);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','employee') NOT NULL DEFAULT 'employee',
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `avatar`, `email_verified_at`, `password`, `role`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Super Admin', 'admin@sekilas.com', 'avatars/oA2Zeo4guiscuzbt4WzK5nMlwxgS0Y55FcjMr9p1.jpg', NULL, '$2y$12$9mrdF/PWnTmMJNs4K31BGOg4PjZbOr1XxSugTrLnthHzwz7UhHjWe', 'admin', NULL, '2026-02-04 07:07:56', '2026-02-06 12:28:32'),
(2, 'Test User', 'test@example.com', NULL, '2026-02-04 07:09:52', '$2y$12$Th7VZVyO0Y2A4b.3424wPeqfQ0CA3GmX9I2e8W/bQUb34oDRuMI/i', 'employee', '6vxagNpWx2', '2026-02-04 07:09:53', '2026-02-04 07:09:53'),
(3, 'Aji (Editor)', 'aji@imzy.work', NULL, NULL, '$2y$12$EkPTkf9Z7MOmGgen5ZC66OIOkMHer.QS9EbdH9LAPNCVfpTyGlfoe', 'employee', NULL, '2026-02-04 21:25:56', '2026-02-04 21:25:56'),
(4, 'Budi (Reviewer)', 'budi@imzy.work', NULL, NULL, '$2y$12$k7rnVBfe6yBLKrSyJzTL7uHV3UYyYy2jctMozwf4uBa.MlsM6rFDa', 'employee', NULL, '2026-02-04 21:25:57', '2026-02-04 21:25:57'),
(5, 'Siti (Finalizer)', 'siti@imzy.work', 'avatars/sfXFqQI8tDfao8Mu9Yfzl990HhJpphaFa48vPAAS.png', NULL, '$2y$12$neArUjMHwTsWsoIeSMKKoOURtFRaQxsKOpfPXOSFJiwdK3GCMw/Si', 'employee', NULL, '2026-02-04 21:25:57', '2026-02-08 05:05:16'),
(6, 'aziz', 'aziz@gmail.com', 'avatars/NCcYyDtyHvs2jUxeanV3VOhP2sWQhijC4MU8svZf.jpg', NULL, '$2y$12$rXwoldULleJas1N1uOMLyeyWUp/Z71QO862tYt0vTvnX9h0YFKTEG', 'employee', NULL, '2026-02-04 21:52:23', '2026-02-06 12:33:53'),
(9, 'alfi', 'alfi@gmail.com', 'avatars/iBc5MpuWUmdoO7Zi9TiOU4x9ULC0vsQRaKW1d2Ku.jpg', NULL, '$2y$12$NNzNmM9SdmeHvfMwNf6poOcaxihL7oKV7D/RChplcep5hXTaRuP6O', 'employee', NULL, '2026-02-08 13:20:16', '2026-02-08 13:21:21');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `activity_logs`
--
ALTER TABLE `activity_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `activity_logs_card_id_foreign` (`card_id`),
  ADD KEY `activity_logs_user_id_foreign` (`user_id`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `cards`
--
ALTER TABLE `cards`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `cards_uuid_unique` (`uuid`),
  ADD KEY `cards_task_id_foreign` (`task_id`),
  ADD KEY `cards_step_id_foreign` (`step_id`),
  ADD KEY `cards_assignee_id_foreign` (`assignee_id`);

--
-- Indexes for table `card_assignments`
--
ALTER TABLE `card_assignments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `card_assignments_card_id_foreign` (`card_id`),
  ADD KEY `card_assignments_step_id_foreign` (`step_id`),
  ADD KEY `card_assignments_user_id_foreign` (`user_id`);

--
-- Indexes for table `card_users`
--
ALTER TABLE `card_users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `card_users_card_id_user_id_unique` (`card_id`,`user_id`),
  ADD KEY `card_users_user_id_foreign` (`user_id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `notifications_notifiable_type_notifiable_id_index` (`notifiable_type`,`notifiable_id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `steps`
--
ALTER TABLE `steps`
  ADD PRIMARY KEY (`id`),
  ADD KEY `steps_task_id_foreign` (`task_id`),
  ADD KEY `steps_default_assignee_id_foreign` (`default_assignee_id`);

--
-- Indexes for table `step_assignees`
--
ALTER TABLE `step_assignees`
  ADD PRIMARY KEY (`id`),
  ADD KEY `step_assignees_step_id_foreign` (`step_id`),
  ADD KEY `step_assignees_user_id_foreign` (`user_id`);

--
-- Indexes for table `step_user_folders`
--
ALTER TABLE `step_user_folders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `step_user_folders_task_id_foreign` (`task_id`),
  ADD KEY `step_user_folders_step_id_foreign` (`step_id`),
  ADD KEY `step_user_folders_user_id_foreign` (`user_id`);

--
-- Indexes for table `tasks`
--
ALTER TABLE `tasks`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `tasks_uuid_unique` (`uuid`);

--
-- Indexes for table `uploads`
--
ALTER TABLE `uploads`
  ADD PRIMARY KEY (`id`),
  ADD KEY `uploads_card_id_foreign` (`card_id`),
  ADD KEY `uploads_step_id_foreign` (`step_id`),
  ADD KEY `uploads_user_id_foreign` (`user_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `activity_logs`
--
ALTER TABLE `activity_logs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=95;

--
-- AUTO_INCREMENT for table `cards`
--
ALTER TABLE `cards`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `card_assignments`
--
ALTER TABLE `card_assignments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `card_users`
--
ALTER TABLE `card_users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT for table `steps`
--
ALTER TABLE `steps`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=42;

--
-- AUTO_INCREMENT for table `step_assignees`
--
ALTER TABLE `step_assignees`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `step_user_folders`
--
ALTER TABLE `step_user_folders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `tasks`
--
ALTER TABLE `tasks`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `uploads`
--
ALTER TABLE `uploads`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `activity_logs`
--
ALTER TABLE `activity_logs`
  ADD CONSTRAINT `activity_logs_card_id_foreign` FOREIGN KEY (`card_id`) REFERENCES `cards` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `activity_logs_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `cards`
--
ALTER TABLE `cards`
  ADD CONSTRAINT `cards_assignee_id_foreign` FOREIGN KEY (`assignee_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `cards_step_id_foreign` FOREIGN KEY (`step_id`) REFERENCES `steps` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `cards_task_id_foreign` FOREIGN KEY (`task_id`) REFERENCES `tasks` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `card_assignments`
--
ALTER TABLE `card_assignments`
  ADD CONSTRAINT `card_assignments_card_id_foreign` FOREIGN KEY (`card_id`) REFERENCES `cards` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `card_assignments_step_id_foreign` FOREIGN KEY (`step_id`) REFERENCES `steps` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `card_assignments_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `card_users`
--
ALTER TABLE `card_users`
  ADD CONSTRAINT `card_users_card_id_foreign` FOREIGN KEY (`card_id`) REFERENCES `cards` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `card_users_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `steps`
--
ALTER TABLE `steps`
  ADD CONSTRAINT `steps_default_assignee_id_foreign` FOREIGN KEY (`default_assignee_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `steps_task_id_foreign` FOREIGN KEY (`task_id`) REFERENCES `tasks` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `step_assignees`
--
ALTER TABLE `step_assignees`
  ADD CONSTRAINT `step_assignees_step_id_foreign` FOREIGN KEY (`step_id`) REFERENCES `steps` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `step_assignees_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `step_user_folders`
--
ALTER TABLE `step_user_folders`
  ADD CONSTRAINT `step_user_folders_step_id_foreign` FOREIGN KEY (`step_id`) REFERENCES `steps` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `step_user_folders_task_id_foreign` FOREIGN KEY (`task_id`) REFERENCES `tasks` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `step_user_folders_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `uploads`
--
ALTER TABLE `uploads`
  ADD CONSTRAINT `uploads_card_id_foreign` FOREIGN KEY (`card_id`) REFERENCES `cards` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `uploads_step_id_foreign` FOREIGN KEY (`step_id`) REFERENCES `steps` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `uploads_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
