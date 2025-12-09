-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 02 Des 2025 pada 12.31
-- Versi server: 10.4.28-MariaDB
-- Versi PHP: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `freshwash_db`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `orders`
--

CREATE TABLE `orders` (
  `order_id` int(11) NOT NULL,
  `order_code` varchar(50) DEFAULT NULL,
  `user_id` int(11) NOT NULL,
  `customer_name` varchar(100) DEFAULT NULL,
  `service_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `plate_number` varchar(20) NOT NULL,
  `order_date` date NOT NULL,
  `time_order` time NOT NULL,
  `car_size` varchar(50) NOT NULL,
  `final_price` decimal(10,2) NOT NULL,
  `status` enum('pending','scheduled','dibatalkan','dalam_antrian','sedang_dicuci','pencucian_selesai','selesai') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `payment_status` varchar(20) DEFAULT 'unpaid'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `orders`
--

INSERT INTO `orders` (`order_id`, `order_code`, `user_id`, `customer_name`, `service_id`, `name`, `plate_number`, `order_date`, `time_order`, `car_size`, `final_price`, `status`, `created_at`, `payment_status`) VALUES
(8, 'FW-20251117-1048-8', 4, 'admin', 10, '', 'X 123 DA', '2025-11-17', '10:48:00', 'S', 100000.00, 'pencucian_selesai', '2025-11-16 22:49:25', 'unpaid'),
(9, 'FW-20251117-1159-9', 4, 'admin', 13, '', 'X 123 DAS', '2025-11-17', '11:59:00', 'M', 100000.00, 'dibatalkan', '2025-11-16 22:59:38', 'unpaid'),
(10, 'FW-20251117-1109-10', 4, 'admin', 17, '', 'C 12345 XYZ', '2025-11-17', '11:09:00', 'M', 200000.00, 'dibatalkan', '2025-11-16 23:09:19', 'unpaid'),
(11, 'FW-20251119-1002-11', 4, 'user1', 16, '', 'C 12345 XYZ', '2025-11-19', '10:02:00', 'S', 65000.00, 'dibatalkan', '2025-11-18 22:02:15', 'unpaid'),
(12, 'FW-20251119-1103-12', 4, 'user1', 7, '', 'X 123 DA', '2025-11-19', '11:03:00', 'S', 25000.00, 'dibatalkan', '2025-11-18 22:03:29', 'unpaid'),
(13, 'FW-20251119-1103-13', 4, 'user1', 7, '', 'X 123 DA', '2025-11-19', '11:03:00', 'S', 25000.00, 'dibatalkan', '2025-11-18 22:07:47', 'unpaid'),
(14, 'FW-20251119-1103-14', 4, 'user1', 7, '', 'X 123 DA', '2025-11-19', '11:03:00', 'S', 25000.00, 'dibatalkan', '2025-11-18 22:08:21', 'unpaid'),
(15, 'FW-20251119-1103-15', 4, 'user1', 7, '', 'X 123 DA', '2025-11-19', '11:03:00', 'S', 25000.00, 'dibatalkan', '2025-11-18 22:09:14', 'unpaid'),
(16, 'FW-20251119-1103-16', 4, 'user1', 7, '', 'X 123 DA', '2025-11-19', '11:03:00', 'S', 25000.00, 'dibatalkan', '2025-11-18 22:09:25', 'unpaid'),
(17, 'FW-20251119-1103-17', 4, 'user1', 7, '', 'X 123 DA', '2025-11-19', '11:03:00', 'S', 25000.00, 'dibatalkan', '2025-11-18 22:10:10', 'unpaid'),
(18, 'FW-20251119-1103-18', 4, 'user1', 7, '', 'X 123 DA', '2025-11-19', '11:03:00', 'S', 25000.00, 'dibatalkan', '2025-11-18 22:12:41', 'unpaid'),
(19, 'FW-20251119-1117-19', 4, 'user1', 10, '', 'X 123 DA', '2025-11-19', '11:17:00', 'M', 120000.00, 'pending', '2025-11-18 22:17:12', 'unpaid'),
(20, 'FW-20251124-1200-20', 8, 'fia', 10, '', 'G 1234', '2025-11-24', '12:00:00', 'S', 100000.00, 'dibatalkan', '2025-11-22 08:29:13', 'unpaid'),
(21, 'FW-20251124-1200-21', 8, 'fia', 17, '', 'G 1234', '2025-11-24', '12:00:00', 'S', 150000.00, 'dibatalkan', '2025-11-22 08:35:15', 'unpaid'),
(22, 'FW-20251124-1200-22', 8, 'fia', 7, '', 'G 1234', '2025-11-24', '12:00:00', 'S', 25000.00, 'sedang_dicuci', '2025-11-22 08:38:15', 'unpaid'),
(23, 'FW-20251124-1300-23', 8, 'fia', 10, '', 'G 1234', '2025-11-24', '13:00:00', 'S', 100000.00, 'dibatalkan', '2025-11-22 09:06:11', 'unpaid'),
(24, 'FW-20251124-1400-24', 8, 'fia', 13, '', 'G 1234', '2025-11-24', '14:00:00', 'S', 75000.00, 'pending', '2025-11-22 09:20:25', 'unpaid'),
(25, 'FW-20251124-1500-25', 8, 'fia', 4, '', 'G 1234', '2025-11-24', '15:00:00', 'S', 35000.00, 'pending', '2025-11-22 09:25:34', 'unpaid'),
(26, 'FW-20251124-1704-26', 8, 'fia', 4, '', 'G 1234', '2025-11-24', '17:04:00', 'S', 35000.00, 'pending', '2025-11-22 09:56:12', 'unpaid'),
(27, 'FW-20251127-1109-27', 8, 'fia', 7, '', 'G 1234', '2025-11-27', '11:09:00', 'M', 30000.00, 'pending', '2025-11-27 04:09:54', 'unpaid'),
(28, 'FW-20251127-1111-28', 8, 'fia', 7, '', 'G 1234', '2025-11-27', '11:11:00', 'M', 30000.00, 'pending', '2025-11-27 04:11:43', 'unpaid'),
(29, 'FW-20251127-1200-29', 8, 'fia', 7, '', 'G 1234', '2025-11-27', '12:00:00', 'L', 35000.00, 'pending', '2025-11-27 04:13:19', 'unpaid'),
(30, 'FW-20251127-1212-30', 8, 'fia', 7, '', 'G 1234', '2025-11-27', '12:12:00', 'L', 35000.00, 'pending', '2025-11-27 04:23:15', 'unpaid'),
(31, 'FW-20251127-1212-31', 8, 'fia', 7, '', 'G 1234', '2025-11-27', '12:12:00', 'L', 35000.00, 'pending', '2025-11-27 04:50:18', 'unpaid'),
(32, 'FW-20251127-1312-32', 8, 'fia', 7, '', 'G 1234', '2025-11-27', '13:12:00', 'S', 25000.00, 'pending', '2025-11-27 04:53:26', 'unpaid'),
(33, 'FW-20251127-1217-33', 8, 'fia', 7, '', 'G 1234', '2025-11-27', '12:17:00', 'M', 30000.00, 'pending', '2025-11-27 04:56:02', 'unpaid'),
(34, 'FW-20251127-1312-34', 8, 'fia', 7, '', 'G 1234', '2025-11-27', '13:12:00', 'S', 25000.00, 'pending', '2025-11-27 04:57:57', 'unpaid'),
(35, 'FW-20251127-1215-35', 8, 'fia', 7, '', 'G 1234', '2025-11-27', '12:15:00', 'S', 25000.00, 'pending', '2025-11-27 05:00:42', 'unpaid'),
(36, 'FW-20251127-1312-36', 8, 'fia', 7, '', 'G 1234', '2025-11-27', '13:12:00', 'S', 25000.00, 'pending', '2025-11-27 05:03:39', 'unpaid'),
(37, 'FW-20251128-1212-37', 9, 'Rhofia', 7, '', 'G 1234', '2025-11-28', '12:12:00', 'S', 25000.00, 'dibatalkan', '2025-11-27 17:29:49', 'unpaid'),
(41, 'FW-20251129-1054-41', 9, 'Rhofia', 7, '', 'G 1234', '2025-11-29', '10:54:00', 'S', 25000.00, 'dibatalkan', '2025-11-29 03:54:13', 'unpaid'),
(42, 'FW-20251129-1200-42', 9, 'Rhofia', 7, '', 'G 1234', '2025-11-29', '12:00:00', 'S', 25000.00, 'dibatalkan', '2025-11-29 04:39:07', 'unpaid'),
(43, 'FW-20251129-1200-43', 9, 'Rhofia', 7, '', 'G 1234', '2025-11-29', '12:00:00', 'L', 35000.00, 'dibatalkan', '2025-11-29 04:51:05', 'unpaid'),
(45, 'FW-20251129-1416-45', 9, 'Rhofia', 13, '', 'G 1234', '2025-11-29', '14:16:00', 'L', 120000.00, 'dibatalkan', '2025-11-29 07:15:22', 'unpaid'),
(46, 'FW-20251129-1655-46', 9, 'Rhofia', 10, '', 'G 1234', '2025-11-29', '16:55:00', 'L', 150000.00, 'dibatalkan', '2025-11-29 09:54:13', 'unpaid'),
(47, 'FW-20251202-1200-47', 9, 'Rhofia', 4, '', 'G 1234', '2025-12-02', '12:00:00', 'S', 35000.00, 'dibatalkan', '2025-12-01 17:26:20', 'unpaid'),
(48, 'FW-20251202-1200-48', 9, 'Rhofia', 4, '', 'G 1234', '2025-12-02', '12:00:00', 'S', 35000.00, 'dibatalkan', '2025-12-01 17:26:35', 'unpaid'),
(49, 'FW-20251202-1200-49', 9, 'Rhofia', 4, '', 'G 1234', '2025-12-02', '12:00:00', 'S', 35000.00, 'dibatalkan', '2025-12-01 17:27:47', 'unpaid'),
(50, 'FW-20251202-1200-50', 9, 'Rhofia', 7, '', 'G 1234', '2025-12-02', '12:00:00', 'S', 25000.00, 'dibatalkan', '2025-12-01 17:29:27', 'unpaid'),
(51, 'FW-20251202-1200-51', 9, 'Rhofia', 4, '', 'G 1234', '2025-12-02', '12:00:00', 'L', 50000.00, 'dibatalkan', '2025-12-01 17:31:46', 'unpaid'),
(52, 'FW-20251202-1200-52', 9, 'Rhofia', 4, '', 'G 1234', '2025-12-02', '12:00:00', 'S', 35000.00, 'dibatalkan', '2025-12-01 17:35:06', 'unpaid'),
(53, 'FW-20251202-1200-53', 9, 'Rhofia', 17, '', 'G 1234', '2025-12-02', '12:00:00', 'S', 150000.00, 'selesai', '2025-12-01 17:39:05', 'paid'),
(55, 'FW-20251202-1201-55', 9, 'Rhofia', 7, '', 'G 1234', '2025-12-02', '12:01:00', 'S', 25000.00, 'dibatalkan', '2025-12-01 18:02:18', NULL),
(56, 'FW-20251202-1212-56', 9, 'Rhofia', 16, '', 'G 1234', '2025-12-02', '12:12:00', 'M', 70000.00, 'dibatalkan', '2025-12-01 18:05:34', NULL),
(57, 'FW-20251202-1320-57', 9, 'Rhofia', 4, '', 'G 1234', '2025-12-02', '13:20:00', 'S', 35000.00, 'selesai', '2025-12-01 18:14:09', 'paid'),
(58, 'FW-20251202-1421-58', 9, 'Rhofia', 13, '', 'G 1234', '2025-12-02', '14:21:00', 'S', 75000.00, 'sedang_dicuci', '2025-12-01 18:16:23', 'paid'),
(59, 'FW-20251202-1324-59', 9, 'Rhofia', 10, '', 'G 1234', '2025-12-02', '13:24:00', 'S', 100000.00, 'sedang_dicuci', '2025-12-01 18:19:50', 'paid'),
(60, 'FW-20251202-1512-60', 9, 'Rhofia', 7, '', 'G 1234', '2025-12-02', '15:12:00', 'S', 25000.00, 'pencucian_selesai', '2025-12-01 18:23:14', 'paid'),
(61, 'FW-20251202-1602-61', 9, 'Rhofia', 10, '', 'G 1234', '2025-12-02', '16:02:00', 'S', 100000.00, 'pencucian_selesai', '2025-12-01 18:29:04', 'paid'),
(62, 'FW-20251202-1701-62', 9, 'Rhofia', 4, '', 'G 1234', '2025-12-02', '17:01:00', 'S', 35000.00, 'pencucian_selesai', '2025-12-01 18:31:04', 'paid'),
(63, 'FW-20251202-1107-63', 9, 'Rhofia', 4, '', 'G 1234', '2025-12-02', '11:07:00', 'S', 35000.00, 'dibatalkan', '2025-12-01 18:36:26', NULL),
(64, 'FW-20251202-0908-64', 9, 'Rhofia', 10, '', 'G 1234', '2025-12-02', '09:08:00', 'S', 100000.00, 'dibatalkan', '2025-12-01 18:40:14', NULL),
(65, 'FW-20251202-0906-65', 9, 'Rhofia', 10, '', 'G 1234', '2025-12-02', '09:06:00', 'S', 100000.00, 'dibatalkan', '2025-12-01 18:50:25', 'unpaid'),
(66, 'FW-20251202-0809-66', 9, 'Rhofia', 17, '', 'G 1234', '2025-12-02', '08:09:00', 'S', 150000.00, 'sedang_dicuci', '2025-12-01 18:52:16', 'paid'),
(67, 'FW-20251202-1212-67', 9, 'Rhofia', 7, '', 'G 1234', '2025-12-02', '12:12:00', 'S', 25000.00, 'sedang_dicuci', '2025-12-01 18:57:28', 'paid'),
(68, 'FW-20251202-1311-68', 9, 'Rhofia', 7, '', 'G 1234', '2025-12-02', '13:11:00', 'S', 25000.00, 'selesai', '2025-12-01 18:59:21', 'paid'),
(69, 'FW-20251202-1312-69', 9, 'Rhofia', 7, '', 'G 1234', '2025-12-02', '13:12:00', 'S', 25000.00, 'dibatalkan', '2025-12-01 19:01:07', 'unpaid'),
(70, 'FW-20251202-1312-70', 9, 'Rhofia', 7, '', 'G 1234', '2025-12-02', '13:12:00', 'M', 30000.00, 'selesai', '2025-12-01 19:03:38', 'paid'),
(71, 'FW-20251202-1204-71', 9, 'Rhofia', 7, '', 'G 1234', '2025-12-02', '12:04:00', 'S', 25000.00, 'selesai', '2025-12-02 05:04:24', 'paid'),
(72, 'FW-20251202-1215-72', 9, 'Rhofia', 7, '', 'G 1234', '2025-12-02', '12:15:00', 'S', 25000.00, 'selesai', '2025-12-02 05:14:24', 'paid'),
(73, 'FW-20251202-1312-73', 9, 'Rhofia', 4, '', 'G 1234', '2025-12-02', '13:12:00', 'M', 40000.00, 'selesai', '2025-12-02 06:08:09', 'paid'),
(74, 'FW-20251202-1730-74', 9, 'Rhofia', 7, '', 'G 1234', '2025-12-02', '17:30:00', 'M', 30000.00, 'dibatalkan', '2025-12-02 10:28:45', 'unpaid'),
(75, 'FW-20251202-1740-75', 9, 'Rhofia', 7, '', 'G 1234', '2025-12-02', '17:40:00', 'S', 25000.00, 'pending', '2025-12-02 10:38:34', 'paid');

-- --------------------------------------------------------

--
-- Struktur dari tabel `payments`
--

CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `order_id` varchar(100) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `provider` varchar(50) NOT NULL,
  `provider_transaction_id` varchar(200) DEFAULT NULL,
  `amount` decimal(12,2) NOT NULL,
  `currency` char(3) NOT NULL DEFAULT 'IDR',
  `status` enum('pending','paid','failed','expired','cancelled','refunded') NOT NULL DEFAULT 'pending',
  `payment_method` varchar(100) DEFAULT NULL,
  `callback_url` varchar(500) DEFAULT NULL,
  `expires_at` datetime DEFAULT NULL,
  `paid_at` datetime DEFAULT NULL,
  `raw_response` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`raw_response`)),
  `signature` varchar(255) DEFAULT NULL,
  `note` text DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `payments`
--

INSERT INTO `payments` (`id`, `order_id`, `user_id`, `provider`, `provider_transaction_id`, `amount`, `currency`, `status`, `payment_method`, `callback_url`, `expires_at`, `paid_at`, `raw_response`, `signature`, `note`, `created_at`, `updated_at`) VALUES
(1, 'ORDER-TEST-1', 1, 'midtrans', NULL, 50000.00, 'IDR', 'pending', NULL, NULL, NULL, NULL, '{\"status_code\":\"404\",\"status_message\":\"Transaction doesn\'t exist.\",\"id\":\"b8492e1c-be20-4818-b1e5-8d7658345815\"}', NULL, NULL, '2025-11-22 15:27:36', '2025-11-22 16:24:44'),
(2, 'ORDER-TEST-2', 2, 'midtrans', NULL, 25000.00, 'IDR', 'pending', NULL, NULL, NULL, NULL, '{\"status_code\":\"404\",\"status_message\":\"Transaction doesn\'t exist.\",\"id\":\"182d3057-df2b-49f9-bf72-a48db72c74a4\"}', NULL, NULL, '2025-11-22 15:27:42', '2025-11-22 16:24:44'),
(3, 'ORDER-INVESTIGATE', 1, 'midtrans', NULL, 10000.00, 'IDR', 'pending', NULL, NULL, NULL, NULL, '{\"status_code\":\"404\",\"status_message\":\"Transaction doesn\'t exist.\",\"id\":\"7d38ca60-95ad-4408-acf9-3b4f8f2c7074\"}', NULL, NULL, '2025-11-22 15:32:43', '2025-11-22 16:24:44'),
(6, 'FW-20251124-1200-22', NULL, 'midtrans', '73d038e0-b4f9-488a-95a0-d932f388055d', 25000.00, 'IDR', 'expired', NULL, NULL, NULL, NULL, '{\"status_code\":\"407\",\"transaction_id\":\"73d038e0-b4f9-488a-95a0-d932f388055d\",\"gross_amount\":\"25000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251124-1200-22\",\"payment_type\":\"qris\",\"signature_key\":\"2f002e5d75e142ff08ac0c6ef60cbc6746fa65c5d764477b12671efb580155a70b808e219af10d7c59f13772296f812d389157bc99c4a00a278f0410c5d4426b\",\"transaction_status\":\"expire\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_time\":\"2025-11-22 15:38:36\",\"expiry_time\":\"2025-11-22 15:53:36\"}', NULL, NULL, '2025-11-22 15:38:17', '2025-11-22 16:24:44'),
(7, 'FW-20251124-1300-23', NULL, 'midtrans', 'aa7751e9-d4ca-4334-a798-d07ef2555a02', 100000.00, 'IDR', 'paid', NULL, NULL, NULL, '2025-11-22 16:24:44', '{\"status_code\":\"200\",\"transaction_id\":\"aa7751e9-d4ca-4334-a798-d07ef2555a02\",\"gross_amount\":\"100000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251124-1300-23\",\"payment_type\":\"qris\",\"signature_key\":\"d078498c6d86d81b599e8584937e3c5981df9a46f5332b57ddadf584322f4ca03fbcdaed2f7b67229b04e26cd87d363b0d916b6f826ca6f07505319c38a343d3\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-11-22 16:06:29\",\"settlement_time\":\"2025-11-22 16:07:10\",\"expiry_time\":\"2025-11-22 16:21:29\"}', NULL, NULL, '2025-11-22 16:06:13', '2025-11-22 16:24:44'),
(8, 'FW-20251124-1400-24', NULL, 'midtrans', '617997ec-02c0-4be2-9e36-1fb5f85f88ee', 75000.00, 'IDR', 'paid', NULL, NULL, NULL, '2025-11-22 16:24:43', '{\"status_code\":\"200\",\"transaction_id\":\"617997ec-02c0-4be2-9e36-1fb5f85f88ee\",\"gross_amount\":\"75000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251124-1400-24\",\"payment_type\":\"qris\",\"signature_key\":\"0460df7be850ac4209212cc2be66fc03f9c20a49964cb5655a5e6e8013923e6bc8ace05c510cb65e1eb425eb2e3413560d0f2ccc4f2c786354e53cb5af00c3f5\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-11-22 16:20:34\",\"settlement_time\":\"2025-11-22 16:20:54\",\"expiry_time\":\"2025-11-22 16:35:34\"}', NULL, NULL, '2025-11-22 16:20:29', '2025-11-22 16:24:43'),
(9, 'FW-20251124-1500-25', NULL, 'midtrans', NULL, 35000.00, 'IDR', 'pending', NULL, NULL, NULL, NULL, '{\"token\":\"3318fd02-2a1d-46e3-8d9d-bb0a3bfed4e4\",\"redirect_url\":\"https://app.sandbox.midtrans.com/snap/v4/redirection/3318fd02-2a1d-46e3-8d9d-bb0a3bfed4e4\"}', NULL, NULL, '2025-11-22 16:25:35', '2025-11-22 16:25:36'),
(10, 'FW-20251124-1704-26', NULL, 'midtrans', NULL, 35000.00, 'IDR', 'pending', NULL, NULL, NULL, NULL, '{\"token\":\"07ddb54f-4cd4-444a-9ac4-cb369da33ff2\",\"redirect_url\":\"https://app.sandbox.midtrans.com/snap/v4/redirection/07ddb54f-4cd4-444a-9ac4-cb369da33ff2\"}', NULL, NULL, '2025-11-22 16:56:14', '2025-11-22 16:56:14'),
(11, 'FW-20251127-1109-27', NULL, 'midtrans', NULL, 30000.00, 'IDR', 'pending', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-27 11:09:56', '2025-11-27 11:09:56'),
(12, 'FW-20251127-1111-28', NULL, 'midtrans', NULL, 30000.00, 'IDR', 'pending', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-27 11:11:44', '2025-11-27 11:11:44'),
(13, 'FW-20251127-1200-29', NULL, 'midtrans', NULL, 35000.00, 'IDR', 'pending', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-27 11:13:21', '2025-11-27 11:13:21'),
(14, 'FW-20251127-1212-30', NULL, 'midtrans', NULL, 35000.00, 'IDR', 'pending', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-27 11:23:17', '2025-11-27 11:23:17'),
(15, '37', 9, 'midtrans', '37', 25000.00, 'IDR', '', NULL, NULL, NULL, NULL, '{\"status_code\":\"404\",\"status_message\":\"Transaction doesn\'t exist.\",\"id\":\"808ec098-d6cf-4645-aa09-0d567207c685\"}', NULL, NULL, '2025-11-28 17:39:11', '2025-12-02 00:20:06'),
(16, '39', 9, 'midtrans', '39', 25000.00, 'IDR', '', NULL, NULL, NULL, NULL, '{\"status_code\":\"404\",\"status_message\":\"Transaction doesn\'t exist.\",\"id\":\"c96cbdb2-d0a0-4d79-8f3a-572d18440f9a\"}', NULL, NULL, '2025-11-28 17:56:11', '2025-12-02 00:20:31'),
(17, '40', 9, 'midtrans', '40', 25000.00, 'IDR', '', NULL, NULL, NULL, NULL, '{\"status_code\":\"404\",\"status_message\":\"Transaction doesn\'t exist.\",\"id\":\"f30893b6-7974-4065-a2b4-bbd996a9bf2a\"}', NULL, NULL, '2025-11-28 18:22:37', '2025-12-02 00:20:17'),
(18, '38', 9, 'midtrans', '38', 30000.00, 'IDR', '', NULL, NULL, NULL, NULL, '{\"status_code\":\"404\",\"status_message\":\"Transaction doesn\'t exist.\",\"id\":\"6d5b0ea0-200c-43d8-ba9d-b1754b6f9a91\"}', NULL, NULL, '2025-11-28 18:27:09', '2025-12-02 00:20:23'),
(19, 'FW-20251129-1200-43', NULL, 'midtrans', NULL, 35000.00, 'IDR', 'pending', NULL, 'http://localhost:5175/payment-result', NULL, NULL, NULL, NULL, NULL, '2025-11-29 11:51:09', '2025-11-29 11:51:09'),
(20, 'TEST-ORDER-SCRIPT-001', 1, 'midtrans', NULL, 12000.00, 'IDR', 'pending', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-29 11:58:06', '2025-11-29 11:58:06'),
(21, 'TEST-PAYMENT-001', 1, 'midtrans', 'MID-94xmyjkvr', 50000.00, 'IDR', 'paid', 'bank_transfer', NULL, NULL, '2025-11-29 14:04:16', '{\"order_id\":\"TEST-PAYMENT-001\",\"status_code\":\"200\",\"gross_amount\":\"50000\",\"signature_key\":\"ec4bfead67c1ea89aebe3b0d23519c674c2029b9782e31cceb28663b0bd8a18026ff5812715f0826e8e21f6a3524b13571dcfbbab377139162c15584d192c074\",\"transaction_status\":\"settlement\",\"payment_type\":\"bank_transfer\",\"transaction_id\":\"MID-94xmyjkvr\",\"transaction_time\":\"2025-11-29T07:04:16.660Z\"}', NULL, NULL, '2025-11-29 14:04:07', '2025-11-29 14:04:16'),
(22, 'FW-2025-1129-1000-999', 1, 'midtrans', NULL, 50000.00, 'IDR', 'pending', NULL, 'http://localhost:5175/payment-result', NULL, NULL, '{\"token\":\"6723a1b9-ea48-4992-8ae7-c2ca4cd06658\",\"redirect_url\":\"https://app.sandbox.midtrans.com/snap/v4/redirection/6723a1b9-ea48-4992-8ae7-c2ca4cd06658\"}', NULL, NULL, '2025-11-29 14:05:14', '2025-11-29 14:05:15'),
(23, 'FW-20251129-1412-44', 9, 'midtrans', 'fe754ef6-b295-492a-9245-ec3aac3f9ba6', 25000.00, 'IDR', 'paid', 'qris', 'http://localhost:5175/payment-result', NULL, '2025-12-02 00:19:33', '{\"status_code\":\"200\",\"transaction_id\":\"fe754ef6-b295-492a-9245-ec3aac3f9ba6\",\"gross_amount\":\"25000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251129-1412-44\",\"payment_type\":\"qris\",\"signature_key\":\"d2ff4e98844abcc725cc1ff7aa09a58d4efbab5bea1adda30d164072a72c7913ffe68f886ef0be4c00667dcca68e5102242f6ec362dd6351b9f94dccef5e4098\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-11-29 14:09:26\",\"settlement_time\":\"2025-11-29 14:09:42\",\"expiry_time\":\"2025-11-29 14:24:26\"}', NULL, NULL, '2025-11-29 14:09:21', '2025-12-02 00:19:33'),
(24, 'FW-20251129-1416-45', 9, 'midtrans', '0ba02ebb-1053-4be9-8182-4079d8c95517', 120000.00, 'IDR', 'paid', 'qris', 'http://localhost:5175/payment-result', NULL, '2025-11-29 16:57:34', '{\"status_code\":\"200\",\"transaction_id\":\"0ba02ebb-1053-4be9-8182-4079d8c95517\",\"gross_amount\":\"120000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251129-1416-45\",\"payment_type\":\"qris\",\"signature_key\":\"76eeb5b0b0d7a34e703a4383a150a8fd2bdccf21babadae0c3a319e2362b2c8d6310475d57d0fcd24a5dac7da5d410636a0e768464d6de8823c2196976d98a82\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-11-29 14:15:29\",\"settlement_time\":\"2025-11-29 14:15:44\",\"expiry_time\":\"2025-11-29 14:30:29\"}', NULL, NULL, '2025-11-29 14:15:26', '2025-11-29 16:57:34'),
(25, 'FW-20251129-1655-46', 9, 'midtrans', 'aa200020-3fd5-4e1d-b443-a2e1896cd40d', 150000.00, 'IDR', 'paid', 'qris', 'http://localhost:5175/payment-result', NULL, '2025-11-29 16:54:43', '{\"status_code\":\"200\",\"transaction_id\":\"aa200020-3fd5-4e1d-b443-a2e1896cd40d\",\"gross_amount\":\"150000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251129-1655-46\",\"payment_type\":\"qris\",\"signature_key\":\"7c8e38a341de33621e890b68bca51b997b1c9b32af60f824241b64d6d872bca21bd3d0b91284574eb21b4609559bde535c919c8fef61f064ac22bf3edb40e589\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-11-29 16:54:20\",\"settlement_time\":\"2025-11-29 16:54:38\",\"expiry_time\":\"2025-11-29 17:09:20\"}', NULL, NULL, '2025-11-29 16:54:17', '2025-11-29 16:54:43'),
(26, 'FW-20251128-1644-38', 9, 'midtrans', '1591c432-3953-4b9b-9956-4900db41778a', 30000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/payment-result', NULL, '2025-12-02 00:19:29', '{\"status_code\":\"200\",\"transaction_id\":\"1591c432-3953-4b9b-9956-4900db41778a\",\"gross_amount\":\"30000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251128-1644-38\",\"payment_type\":\"qris\",\"signature_key\":\"ea1d7430b1a85dbc3a0c1203ca8a883aff4f06cab77b23698415572ab05e91a10a4fba5c5cec1be65a04e9bfc7a69c4fdfb4beb08903590eb30b37ba67f01df1\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 00:06:49\",\"settlement_time\":\"2025-12-02 00:07:19\",\"expiry_time\":\"2025-12-02 00:21:49\"}', NULL, NULL, '2025-12-02 00:06:44', '2025-12-02 00:19:29'),
(28, 'FW-20251128-1756-39', 9, 'midtrans', '5d07efe7-18bf-4af0-8d90-e8e2fb749b93', 25000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/payment-result', NULL, '2025-12-02 00:19:25', '{\"status_code\":\"200\",\"transaction_id\":\"5d07efe7-18bf-4af0-8d90-e8e2fb749b93\",\"gross_amount\":\"25000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251128-1756-39\",\"payment_type\":\"qris\",\"signature_key\":\"de5f4279d74f6ac3acbb26e2a6cefcc678e5c2830c7e16d71875d3fbdbf83d8e8f002b6cf221ecde4ad50cf72e722f71e237dd1d12467b4ce72b6a843a6fd955\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 00:15:29\",\"settlement_time\":\"2025-12-02 00:15:52\",\"expiry_time\":\"2025-12-02 00:30:29\"}', NULL, NULL, '2025-12-02 00:15:24', '2025-12-02 00:19:25'),
(31, 'FW-20251128-1823-40', 9, 'midtrans', '95d4e5f0-3fc2-40a8-a26c-8322f6b8192a', 25000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/payment-result', NULL, '2025-12-02 00:21:47', '{\"status_code\":\"200\",\"transaction_id\":\"95d4e5f0-3fc2-40a8-a26c-8322f6b8192a\",\"gross_amount\":\"25000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251128-1823-40\",\"payment_type\":\"qris\",\"signature_key\":\"285686529409e4bc256277f1aba533e8f9572e8c132b879f3615f43f880a9a1c0760ed4906e35da8f06b024225a8f5ea7448cf2a6e6929e4e273d475bd20100d\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 00:21:13\",\"settlement_time\":\"2025-12-02 00:21:39\",\"expiry_time\":\"2025-12-02 00:36:13\"}', NULL, NULL, '2025-12-02 00:21:10', '2025-12-02 00:21:47'),
(32, 'FW-20251202-1200-54', 9, 'midtrans', '6cc7529a-48c6-4d2a-874d-adfe2f148040', 25000.00, 'IDR', 'paid', 'qris', 'http://localhost:5175/payment-result', NULL, '2025-12-02 00:43:02', '{\"status_code\":\"200\",\"transaction_id\":\"6cc7529a-48c6-4d2a-874d-adfe2f148040\",\"gross_amount\":\"25000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1200-54\",\"payment_type\":\"qris\",\"signature_key\":\"b763d74097097056c69106a807c2b3eedf80aa3775d7cf8996306430daf2ebe7bdaec5303b5d05c5bcd263b139ce85f0099af71d6830290c156c4b49c371d88b\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 00:42:31\",\"settlement_time\":\"2025-12-02 00:42:57\",\"expiry_time\":\"2025-12-02 00:57:31\"}', NULL, NULL, '2025-12-02 00:42:20', '2025-12-02 00:43:02'),
(33, 'FW-20251202-1201-55', 9, 'midtrans', 'FW-20251202-1201-55', 25000.00, 'IDR', '', NULL, 'http://localhost:5175/payment-result', NULL, NULL, '{\"status_code\":\"404\",\"status_message\":\"Transaction doesn\'t exist.\",\"id\":\"0a8050a3-9bef-4022-bf55-956598cdb39d\"}', NULL, NULL, '2025-12-02 01:02:24', '2025-12-02 01:05:59'),
(34, 'FW-20251202-1212-56', 9, 'midtrans', 'FW-20251202-1212-56', 70000.00, 'IDR', '', NULL, 'http://localhost:5175/payment-result', NULL, NULL, '{\"status_code\":\"404\",\"status_message\":\"Transaction doesn\'t exist.\",\"id\":\"84992d85-544b-4372-bb00-756fd798dc98\"}', NULL, NULL, '2025-12-02 01:05:39', '2025-12-02 01:07:42'),
(36, 'FW-20251202-1200-53', 9, 'midtrans', '96acf09e-2e26-4cfe-aa08-1bfc042a5315', 150000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/payment-result', NULL, '2025-12-02 01:07:04', '{\"status_code\":\"200\",\"transaction_id\":\"96acf09e-2e26-4cfe-aa08-1bfc042a5315\",\"gross_amount\":\"150000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1200-53\",\"payment_type\":\"qris\",\"signature_key\":\"223e125b8a588ddde586ba6dc00b1b81c7a268d5465a2c45dd37fff364aab5b7156d88bd21ca809241ce3585a10962af16fb449c0349974590707231eaa48f08\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 01:06:34\",\"settlement_time\":\"2025-12-02 01:06:59\",\"expiry_time\":\"2025-12-02 01:21:34\"}', NULL, NULL, '2025-12-02 01:06:29', '2025-12-02 01:07:04'),
(38, 'FW-20251202-1320-57', 9, 'midtrans', '863ae779-b8ac-4a97-b74b-fc7ae47fff12', 35000.00, 'IDR', 'paid', 'qris', 'http://localhost:5175/payment-result', NULL, '2025-12-02 01:14:52', '{\"status_code\":\"200\",\"transaction_id\":\"863ae779-b8ac-4a97-b74b-fc7ae47fff12\",\"gross_amount\":\"35000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1320-57\",\"payment_type\":\"qris\",\"signature_key\":\"cbecab9ac15e8a8199426b131591ca5b4ad24fb595cee4a180ace1c2bbd567e0a6244f1a6483b43b0645b41a86a36ccfb82bcda5ddced9f7e9234d6d75108810\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 01:14:26\",\"settlement_time\":\"2025-12-02 01:14:44\",\"expiry_time\":\"2025-12-02 01:29:26\"}', NULL, NULL, '2025-12-02 01:14:15', '2025-12-02 01:14:52'),
(39, 'FW-20251202-1421-58', 9, 'midtrans', '24022c69-95df-4eff-a061-07cca1651ca6', 75000.00, 'IDR', 'paid', 'qris', 'http://localhost:5175/payment-result', NULL, '2025-12-02 01:16:58', '{\"status_code\":\"200\",\"transaction_id\":\"24022c69-95df-4eff-a061-07cca1651ca6\",\"gross_amount\":\"75000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1421-58\",\"payment_type\":\"qris\",\"signature_key\":\"abafb5165f7e31bc75da692c4fe4021b49784a5fb62d73b77180a94d8aafca241e09dc9eb932b444bb9a8dee07007e4631ab4b0777cae449d4d65063288701a7\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 01:16:32\",\"settlement_time\":\"2025-12-02 01:16:48\",\"expiry_time\":\"2025-12-02 01:31:32\"}', NULL, NULL, '2025-12-02 01:16:29', '2025-12-02 01:16:58'),
(40, 'FW-20251202-1324-59', 9, 'midtrans', 'c149a812-6910-49c4-b29e-0a44858336fd', 100000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/profile/orders', NULL, '2025-12-02 01:20:27', '{\"status_code\":\"200\",\"transaction_id\":\"c149a812-6910-49c4-b29e-0a44858336fd\",\"gross_amount\":\"100000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1324-59\",\"payment_type\":\"qris\",\"signature_key\":\"58ff83d18b44c0a10525cdf38892580832d89f962be3de4605451d7637d0a573481dfc43690238a03b027ab89b5c5dfa8cb55512742843cce9714fedbce4d789\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 01:19:59\",\"settlement_time\":\"2025-12-02 01:20:16\",\"expiry_time\":\"2025-12-02 01:34:59\"}', NULL, NULL, '2025-12-02 01:19:54', '2025-12-02 01:20:27'),
(42, 'FW-20251202-1512-60', 9, 'midtrans', '7ea86914-d08f-4f3f-bb64-4d0dbb5a6199', 25000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/payment-result', NULL, '2025-12-02 01:26:48', '{\"status_code\":\"200\",\"transaction_id\":\"7ea86914-d08f-4f3f-bb64-4d0dbb5a6199\",\"gross_amount\":\"25000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1512-60\",\"payment_type\":\"qris\",\"signature_key\":\"606d85cfb62a3805853e84a8f840c46c293dc8210d524bd7e8f41d0f8b1e84c866957d4950eb8d0fbfb1b64537fe745a7c528953a84b75555c60853a068063a6\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 01:26:21\",\"settlement_time\":\"2025-12-02 01:26:38\",\"expiry_time\":\"2025-12-02 01:41:21\"}', NULL, NULL, '2025-12-02 01:23:19', '2025-12-02 01:26:48'),
(47, 'FW-20251202-1602-61', 9, 'midtrans', 'bb52eebb-1640-4b29-9022-70b48cb2a0f3', 100000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/profile/orders', NULL, '2025-12-02 01:29:49', '{\"status_code\":\"200\",\"transaction_id\":\"bb52eebb-1640-4b29-9022-70b48cb2a0f3\",\"gross_amount\":\"100000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1602-61\",\"payment_type\":\"qris\",\"signature_key\":\"4afdc826fd8bb8a609bf83b15ddf0f8281506620b55a7c1455ff99c6c5925343268d85725fd2bdd50451d35c72c327e5ea45e23b69f7b436a23c96a6d3ae2531\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 01:29:12\",\"settlement_time\":\"2025-12-02 01:29:29\",\"expiry_time\":\"2025-12-02 01:44:12\"}', NULL, NULL, '2025-12-02 01:29:10', '2025-12-02 01:29:49'),
(48, 'FW-20251202-1701-62', 9, 'midtrans', '4112b94e-9d75-4396-8f5b-29e937b77e48', 35000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/payment-result', NULL, '2025-12-02 01:32:01', '{\"status_code\":\"200\",\"transaction_id\":\"4112b94e-9d75-4396-8f5b-29e937b77e48\",\"gross_amount\":\"35000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1701-62\",\"payment_type\":\"qris\",\"signature_key\":\"513b5a1a40960aec50de830202ce9941fbaeb7ea0d90bd63c80a73255972fb215e3f37e269c71b9930da89b6225c34078b880dc6f7ba608e50d3dcd15e673d2f\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 01:31:28\",\"settlement_time\":\"2025-12-02 01:31:47\",\"expiry_time\":\"2025-12-02 01:46:28\"}', NULL, NULL, '2025-12-02 01:31:12', '2025-12-02 01:32:01'),
(50, 'FW-20251202-1107-63', 9, 'midtrans', 'FW-20251202-1107-63', 35000.00, 'IDR', '', NULL, 'http://localhost:5173/profile/orders', NULL, NULL, '{\"status_code\":\"404\",\"status_message\":\"Transaction doesn\'t exist.\",\"id\":\"bfac54d9-7ba1-4a08-8295-76c108602a8d\"}', NULL, NULL, '2025-12-02 01:36:31', '2025-12-02 01:37:29'),
(51, 'FW-20251202-0908-64', 9, 'midtrans', 'FW-20251202-0908-64', 100000.00, 'IDR', '', NULL, 'http://localhost:5173/profile/orders', NULL, NULL, '{\"status_code\":\"404\",\"status_message\":\"Transaction doesn\'t exist.\",\"id\":\"6249e7ab-ca38-4354-b56f-ecbf4e6bbc16\"}', NULL, NULL, '2025-12-02 01:40:18', '2025-12-02 01:40:59'),
(52, 'FW-20251202-0906-65', 9, 'midtrans', NULL, 100000.00, 'IDR', 'pending', NULL, 'http://localhost:5173/profile/orders', NULL, NULL, '{\"token\":\"2196957c-64ee-4047-9e9d-7991942ed3ca\",\"redirect_url\":\"https://app.sandbox.midtrans.com/snap/v4/redirection/2196957c-64ee-4047-9e9d-7991942ed3ca\"}', NULL, NULL, '2025-12-02 01:50:31', '2025-12-02 01:50:31'),
(53, 'FW-20251202-0809-66', 9, 'midtrans', 'b5d2693b-3bdc-4705-b63d-4098fe9ebb47', 150000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/profile/orders', NULL, '2025-12-02 01:52:59', '{\"status_code\":\"200\",\"transaction_id\":\"b5d2693b-3bdc-4705-b63d-4098fe9ebb47\",\"gross_amount\":\"150000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-0809-66\",\"payment_type\":\"qris\",\"signature_key\":\"973bdd1aeab7eda788b6045bd195b4bd71a14f473bf41d098135e256a6fafe58a37abd04a7b870cb235528b394e4f76e3da951f2c45057067d49304707b9771d\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 01:52:23\",\"settlement_time\":\"2025-12-02 01:52:45\",\"expiry_time\":\"2025-12-02 02:07:23\"}', NULL, NULL, '2025-12-02 01:52:20', '2025-12-02 01:52:59'),
(54, 'FW-20251202-1212-67', 9, 'midtrans', 'c70e7629-d65e-464e-ad31-1ad2da567123', 25000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/payment-result', NULL, '2025-12-02 01:58:52', '{\"status_code\":\"200\",\"transaction_id\":\"c70e7629-d65e-464e-ad31-1ad2da567123\",\"gross_amount\":\"25000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1212-67\",\"payment_type\":\"qris\",\"signature_key\":\"a1d9aa732be89a347f7047e7bb4b9142135110e459d8326394d30559d3e649cd720d896d8bbd61eb99ab0dc01cb396869cdb620df8d7b5271823e7cd711f63f5\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 01:57:47\",\"settlement_time\":\"2025-12-02 01:58:20\",\"expiry_time\":\"2025-12-02 02:12:47\"}', NULL, NULL, '2025-12-02 01:57:33', '2025-12-02 01:58:52'),
(56, 'FW-20251202-1311-68', 9, 'midtrans', 'abd20805-4884-468c-aa6a-900fe65dd717', 25000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/profile/orders', NULL, '2025-12-02 02:00:07', '{\"status_code\":\"200\",\"transaction_id\":\"abd20805-4884-468c-aa6a-900fe65dd717\",\"gross_amount\":\"25000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1311-68\",\"payment_type\":\"qris\",\"signature_key\":\"2b56e8873d84c09ad58c40f76eca5d95b0b02fcb793f0b5cea245f23bf44ed03f4f1cd5264609b22031ba37cd800fa3197d3d16f18df474885c2ac054ab2c249\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 01:59:31\",\"settlement_time\":\"2025-12-02 01:59:52\",\"expiry_time\":\"2025-12-02 02:14:31\"}', NULL, NULL, '2025-12-02 01:59:26', '2025-12-02 02:00:07'),
(57, 'FW-20251202-1312-69', 9, 'midtrans', NULL, 25000.00, 'IDR', 'pending', NULL, 'http://localhost:5173/profile/orders', NULL, NULL, '{\"token\":\"8c63a879-2af6-4526-8347-aa1ed404983d\",\"redirect_url\":\"https://app.sandbox.midtrans.com/snap/v4/redirection/8c63a879-2af6-4526-8347-aa1ed404983d\"}', NULL, NULL, '2025-12-02 02:01:10', '2025-12-02 02:01:10'),
(58, 'FW-20251202-1312-70', 9, 'midtrans', 'a57f6b9c-12f4-4828-a960-9825dc120ea4', 30000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/profile/orders', NULL, '2025-12-02 02:04:46', '{\"status_code\":\"200\",\"transaction_id\":\"a57f6b9c-12f4-4828-a960-9825dc120ea4\",\"gross_amount\":\"30000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1312-70\",\"payment_type\":\"qris\",\"signature_key\":\"079a2ec8d9076cc2d1217bd255ae73392b51f9bbf90bab687a99a793493c3b5ea6ba9a6923d1127ad00e963d17bdc15be11efd96e3d9155723e72bd745cfda88\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 02:03:49\",\"settlement_time\":\"2025-12-02 02:04:26\",\"expiry_time\":\"2025-12-02 02:18:49\"}', NULL, NULL, '2025-12-02 02:03:42', '2025-12-02 02:04:46'),
(59, 'FW-20251202-1204-71', 9, 'midtrans', 'debbc1a6-e4bc-4b74-9cdb-1efd42f4fedb', 25000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/profile/orders', NULL, '2025-12-02 12:05:18', '{\"status_code\":\"200\",\"transaction_id\":\"debbc1a6-e4bc-4b74-9cdb-1efd42f4fedb\",\"gross_amount\":\"25000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1204-71\",\"payment_type\":\"qris\",\"signature_key\":\"5d449422847b07c4afe7ee2d9f88797e4423dafe05c11b064760908d71f9d050c3d50d51a4d437930e08e99d78c21f4748552056ca06498a0e9c6c286ae20031\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 12:04:31\",\"settlement_time\":\"2025-12-02 12:04:51\",\"expiry_time\":\"2025-12-02 12:19:31\"}', NULL, NULL, '2025-12-02 12:04:28', '2025-12-02 12:05:18'),
(60, 'FW-20251202-1215-72', 9, 'midtrans', 'e617dc36-490b-4348-814c-1d1970be7f4f', 25000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/profile/orders', NULL, '2025-12-02 12:15:09', '{\"status_code\":\"200\",\"transaction_id\":\"e617dc36-490b-4348-814c-1d1970be7f4f\",\"gross_amount\":\"25000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1215-72\",\"payment_type\":\"qris\",\"signature_key\":\"2733cab0afc2619d60c25f8ec1486db57b8867e489bbc42ebf0ecdf7a3be567978311ce2336f6f63f3438a1cffb7c93fea4330b8875a24ff3212e9f45ca57096\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 12:14:39\",\"settlement_time\":\"2025-12-02 12:14:57\",\"expiry_time\":\"2025-12-02 12:29:38\"}', NULL, NULL, '2025-12-02 12:14:32', '2025-12-02 12:15:09'),
(61, 'FW-20251202-1312-73', 9, 'midtrans', '8a0815c9-e90a-4f0c-8ab1-c9350a820307', 40000.00, 'IDR', 'paid', 'qris', 'http://localhost:5173/profile/orders', NULL, '2025-12-02 13:09:00', '{\"status_code\":\"200\",\"transaction_id\":\"8a0815c9-e90a-4f0c-8ab1-c9350a820307\",\"gross_amount\":\"40000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1312-73\",\"payment_type\":\"qris\",\"signature_key\":\"09bd570f1d5b8066d2e96df67cad2ab709fd117ac464bb2918202b9fef5e08ea753281c0d31689a19db46c947adebc936422eaed9020b9928230ec26a8966c19\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 13:08:16\",\"settlement_time\":\"2025-12-02 13:08:38\",\"expiry_time\":\"2025-12-02 13:23:16\"}', NULL, NULL, '2025-12-02 13:08:13', '2025-12-02 13:09:00'),
(62, 'FW-20251202-1730-74', 9, 'midtrans', NULL, 30000.00, 'IDR', 'pending', NULL, 'http://localhost:5174/payment-result', NULL, NULL, '{\"token\":\"bfb96ab3-c3f5-4cb4-971d-ab280ed6271e\",\"redirect_url\":\"https://app.sandbox.midtrans.com/snap/v4/redirection/bfb96ab3-c3f5-4cb4-971d-ab280ed6271e\"}', NULL, NULL, '2025-12-02 17:29:31', '2025-12-02 17:41:09'),
(69, 'FW-20251202-1740-75', 9, 'midtrans', 'a90f7261-ea56-4e31-bfe3-011e4e0fa68f', 25000.00, 'IDR', 'paid', 'qris', 'http://localhost:5174/payment-result', NULL, '2025-12-02 17:39:31', '{\"status_code\":\"200\",\"transaction_id\":\"a90f7261-ea56-4e31-bfe3-011e4e0fa68f\",\"gross_amount\":\"25000.00\",\"currency\":\"IDR\",\"order_id\":\"FW-20251202-1740-75\",\"payment_type\":\"qris\",\"signature_key\":\"61aba648687ce226b1d71f6cf2f4d17aafe04a09ed5d2e937f81a82649e0d302d37149ef10bcb93311b85510c73bf36810f8ab37f0f809dc2b10ed3fd0c658f0\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"status_message\":\"Success, transaction is found\",\"merchant_id\":\"G393989872\",\"transaction_type\":\"on-us\",\"issuer\":\"gopay\",\"acquirer\":\"gopay\",\"transaction_time\":\"2025-12-02 17:38:56\",\"settlement_time\":\"2025-12-02 17:39:18\",\"expiry_time\":\"2025-12-02 17:53:56\"}', NULL, NULL, '2025-12-02 17:38:38', '2025-12-02 17:39:31');

-- --------------------------------------------------------

--
-- Struktur dari tabel `reviews`
--

CREATE TABLE `reviews` (
  `review_id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `service_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `rating` int(11) DEFAULT NULL CHECK (`rating` between 1 and 5),
  `comment` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `reviews`
--

INSERT INTO `reviews` (`review_id`, `order_id`, `service_id`, `user_id`, `rating`, `comment`, `created_at`) VALUES
(5, 43, 7, 9, 5, 'baguss', '2025-11-29 14:10:35');

-- --------------------------------------------------------

--
-- Struktur dari tabel `services`
--

CREATE TABLE `services` (
  `service_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `display_name` varchar(255) DEFAULT NULL,
  `description` text NOT NULL,
  `price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `duration` varchar(50) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `slug` varchar(120) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `is_bundling` int(11) DEFAULT 0,
  `sizes` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`sizes`))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `services`
--

INSERT INTO `services` (`service_id`, `name`, `display_name`, `description`, `price`, `duration`, `image_url`, `slug`, `created_at`, `is_bundling`, `sizes`) VALUES
(4, 'Cuci Mobil Angkat', 'Buang Jamur Kaca Full', 'Menghilangkan jamur kaca secara menyeluruh, membuat kaca jernih kembali.', 0.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, NULL),
(7, 'Cuci Mobil Cepat', 'Buang Jamur Kaca Full', 'Menghilangkan jamur kaca secara menyeluruh, membuat kaca jernih kembali.', 0.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, NULL),
(10, 'Cuci Premium', 'Buang Jamur Kaca Full', 'Menghilangkan jamur kaca secara menyeluruh, membuat kaca jernih kembali.', 0.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, NULL),
(13, 'Detailing Mesin', 'Buang Jamur Kaca Full', 'Menghilangkan jamur kaca secara menyeluruh, membuat kaca jernih kembali.', 0.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, NULL),
(16, 'Cuci dan Buang Aspal', 'Buang Jamur Kaca Full', 'Menghilangkan jamur kaca secara menyeluruh, membuat kaca jernih kembali.', 0.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, NULL),
(17, 'Buang Jamur Kaca Full', 'Buang Jamur Kaca Full', 'Menghilangkan jamur kaca secara menyeluruh, membuat kaca jernih kembali.', 0.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, NULL);

-- --------------------------------------------------------

--
-- Struktur dari tabel `services_backup`
--

CREATE TABLE `services_backup` (
  `service_id` int(11) NOT NULL DEFAULT 0,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `duration` varchar(50) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `slug` varchar(120) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `is_bundling` int(11) DEFAULT 0,
  `size` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `services_backup`
--

INSERT INTO `services_backup` (`service_id`, `name`, `description`, `price`, `duration`, `image_url`, `slug`, `created_at`, `is_bundling`, `size`) VALUES
(4, 'Cuci Mobil Angkat', 'Cuci mobil hidrolik ukuran kecil (S)', 35000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'S'),
(5, 'Cuci Mobil Angkat', 'Cuci mobil hidrolik ukuran sedang (M)', 40000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'M'),
(6, 'Cuci Mobil Angkat', 'Cuci mobil hidrolik ukuran besar (L)', 50000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'L'),
(7, 'Cuci Mobil Cepat', 'Cuci kilat mobil ukuran kecil (S)', 25000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'S'),
(8, 'Cuci Mobil Cepat', 'Cuci kilat mobil ukuran sedang (M)', 30000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'M'),
(9, 'Cuci Mobil Cepat', 'Cuci kilat mobil ukuran besar (L)', 35000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'L'),
(10, 'Cuci Premium', 'Paket cuci mobil premium ukuran kecil (S)', 100000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'S'),
(11, 'Cuci Premium', 'Paket cuci mobil premium ukuran sedang (M)', 120000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'M'),
(12, 'Cuci Premium', 'Paket cuci mobil premium ukuran besar (L)', 150000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'L'),
(13, 'Detailing Mesin', 'Detailing ruang mesin untuk mobil kecil (S)', 75000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'S'),
(14, 'Detailing Mesin', 'Detailing ruang mesin untuk mobil sedang (M)', 100000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'M'),
(15, 'Detailing Mesin', 'Detailing ruang mesin untuk mobil besar (L)', 120000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'L'),
(16, 'Cuci + Buang Aspal', 'Paket cuci + penghilangan aspal (tambah dari paket dasar)', 30000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, NULL),
(17, 'Buang Jamur Kaca Full', 'Penghilangan jamur kaca full mobil kecil (S)', 150000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'S'),
(18, 'Buang Jamur Kaca Full', 'Penghilangan jamur kaca full mobil sedang (M)', 200000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'M'),
(19, 'Buang Jamur Kaca Full', 'Penghilangan jamur kaca full mobil besar (L)', 250000.00, NULL, NULL, NULL, '2025-11-16 21:23:04', 0, 'L');

-- --------------------------------------------------------

--
-- Struktur dari tabel `service_prices`
--

CREATE TABLE `service_prices` (
  `id` int(11) NOT NULL,
  `service_id` int(11) NOT NULL,
  `size` enum('S','M','L') NOT NULL,
  `price` decimal(10,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `service_prices`
--

INSERT INTO `service_prices` (`id`, `service_id`, `size`, `price`) VALUES
(1, 4, 'S', 35000.00),
(2, 4, 'M', 40000.00),
(3, 4, 'L', 50000.00),
(4, 7, 'S', 25000.00),
(5, 7, 'M', 30000.00),
(6, 7, 'L', 35000.00),
(7, 10, 'S', 100000.00),
(8, 10, 'M', 120000.00),
(9, 10, 'L', 150000.00),
(10, 13, 'S', 75000.00),
(11, 13, 'M', 100000.00),
(12, 13, 'L', 120000.00),
(13, 16, 'S', 65000.00),
(14, 16, 'M', 70000.00),
(15, 16, 'L', 80000.00),
(16, 17, 'S', 150000.00),
(17, 17, 'M', 200000.00),
(18, 17, 'L', 250000.00);

-- --------------------------------------------------------

--
-- Struktur dari tabel `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone_number` varchar(20) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `photo_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `users`
--

INSERT INTO `users` (`user_id`, `name`, `email`, `phone_number`, `password`, `photo_url`, `created_at`) VALUES
(1, 'John Doe', 'john@example.com', '081234567890', 'hashedpass123', NULL, '2025-11-16 20:36:03'),
(2, 'Jane Smith', 'jane@example.com', '081298765432', 'hashedpass456', NULL, '2025-11-16 20:36:03'),
(3, 'Mike Jordan', 'mjordan@example.com', '082123456789', 'hashedpass789', NULL, '2025-11-16 20:36:03'),
(4, 'user1', 'user@gmail.com', '081232223331', '$2b$10$c8j2Q6PEg6S5AScbktGjKe0RlTHgd.ZCGztttKbCXL5XYXyfwxmcu', NULL, '2025-11-16 20:38:18'),
(7, 'admin', 'loginadmin@freshwash.com', '081232223332', '$2b$10$i7pMdTpwu.ja.p7PzPQpDev5vaPzztZ.Md8a7X7hrtvlDWkhDDaei', NULL, '2025-11-16 21:10:40'),
(8, 'fia', 'sitirhofiah2@gmail.com', '085293750486', '$2b$10$45SdnVe/iY2ib.Y1bFDxKexHxBxX185L18SjqmnCOPgpmwZuHGgLm', NULL, '2025-11-22 07:53:57'),
(9, 'Rhofia', 'nasiah.adiluhur@gmail.com', '085293750486', '$2b$10$r1AWnV5s72DlAXdUad2C6.Jwh3voS0mIWRYxWHw3OMcwDrhYN37R2', NULL, '2025-11-27 17:26:50');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`order_id`),
  ADD KEY `fk_orders_user` (`user_id`),
  ADD KEY `fk_orders_service` (`service_id`);

--
-- Indeks untuk tabel `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `order_id` (`order_id`),
  ADD KEY `idx_user_id` (`user_id`),
  ADD KEY `idx_status` (`status`),
  ADD KEY `idx_provider` (`provider`),
  ADD KEY `idx_order_id` (`order_id`);

--
-- Indeks untuk tabel `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`review_id`),
  ADD KEY `fk_reviews_order` (`order_id`),
  ADD KEY `fk_reviews_service` (`service_id`),
  ADD KEY `fk_reviews_user` (`user_id`);

--
-- Indeks untuk tabel `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`service_id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indeks untuk tabel `service_prices`
--
ALTER TABLE `service_prices`
  ADD PRIMARY KEY (`id`),
  ADD KEY `service_id` (`service_id`);

--
-- Indeks untuk tabel `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `orders`
--
ALTER TABLE `orders`
  MODIFY `order_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=76;

--
-- AUTO_INCREMENT untuk tabel `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=72;

--
-- AUTO_INCREMENT untuk tabel `reviews`
--
ALTER TABLE `reviews`
  MODIFY `review_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT untuk tabel `services`
--
ALTER TABLE `services`
  MODIFY `service_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT untuk tabel `service_prices`
--
ALTER TABLE `service_prices`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT untuk tabel `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `fk_orders_service` FOREIGN KEY (`service_id`) REFERENCES `services` (`service_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `fk_reviews_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_reviews_service` FOREIGN KEY (`service_id`) REFERENCES `services` (`service_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_reviews_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `service_prices`
--
ALTER TABLE `service_prices`
  ADD CONSTRAINT `service_prices_ibfk_1` FOREIGN KEY (`service_id`) REFERENCES `services` (`service_id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
