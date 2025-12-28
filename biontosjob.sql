--
-- PostgreSQL database dump
--

-- Dumped from database version 17.5
-- Dumped by pg_dump version 17.5

-- Started on 2025-12-01 23:53:04

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 243 (class 1259 OID 59315)
-- Name: attendance_log; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.attendance_log (
    id integer NOT NULL,
    user_id integer,
    booking_id integer,
    arrived_at time without time zone,
    left_at time without time zone,
    status character varying(20) DEFAULT 'present'::character varying,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.attendance_log OWNER TO postgres;

--
-- TOC entry 242 (class 1259 OID 59314)
-- Name: attendance_log_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.attendance_log_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.attendance_log_id_seq OWNER TO postgres;

--
-- TOC entry 5072 (class 0 OID 0)
-- Dependencies: 242
-- Name: attendance_log_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.attendance_log_id_seq OWNED BY public.attendance_log.id;


--
-- TOC entry 230 (class 1259 OID 59179)
-- Name: bookings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bookings (
    id integer NOT NULL,
    user_id integer,
    process_id integer,
    shift_date date NOT NULL,
    start_time time without time zone NOT NULL,
    end_time time without time zone NOT NULL,
    status character varying(20) DEFAULT 'scheduled'::character varying,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.bookings OWNER TO postgres;

--
-- TOC entry 229 (class 1259 OID 59178)
-- Name: bookings_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.bookings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.bookings_id_seq OWNER TO postgres;

--
-- TOC entry 5073 (class 0 OID 0)
-- Dependencies: 229
-- Name: bookings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.bookings_id_seq OWNED BY public.bookings.id;


--
-- TOC entry 220 (class 1259 OID 59079)
-- Name: detailed_payments; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.detailed_payments (
    id integer NOT NULL,
    user_id integer,
    shift_id integer,
    process_id integer,
    hours_worked numeric(5,2),
    picks_completed integer,
    rate_per_pick numeric(10,2),
    rate_per_hour numeric(10,2),
    total_payment numeric(10,2),
    payment_date date DEFAULT CURRENT_DATE
);


ALTER TABLE public.detailed_payments OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 59078)
-- Name: detailed_payments_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.detailed_payments_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.detailed_payments_id_seq OWNER TO postgres;

--
-- TOC entry 5074 (class 0 OID 0)
-- Dependencies: 219
-- Name: detailed_payments_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.detailed_payments_id_seq OWNED BY public.detailed_payments.id;


--
-- TOC entry 228 (class 1259 OID 59165)
-- Name: hourly_rates; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.hourly_rates (
    id integer NOT NULL,
    process_id integer,
    rate numeric(10,2) NOT NULL,
    description text
);


ALTER TABLE public.hourly_rates OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 59164)
-- Name: hourly_rates_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.hourly_rates_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.hourly_rates_id_seq OWNER TO postgres;

--
-- TOC entry 5075 (class 0 OID 0)
-- Dependencies: 227
-- Name: hourly_rates_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.hourly_rates_id_seq OWNED BY public.hourly_rates.id;


--
-- TOC entry 236 (class 1259 OID 59244)
-- Name: payouts; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.payouts (
    id integer NOT NULL,
    user_id integer,
    booking_id integer,
    total_picks integer NOT NULL,
    picks_amount numeric(10,2) NOT NULL,
    hours_amount numeric(10,2) NOT NULL,
    total_amount numeric(10,2) NOT NULL,
    status character varying(20) DEFAULT 'pending'::character varying,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    paid_at timestamp without time zone
);


ALTER TABLE public.payouts OWNER TO postgres;

--
-- TOC entry 235 (class 1259 OID 59243)
-- Name: payouts_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.payouts_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.payouts_id_seq OWNER TO postgres;

--
-- TOC entry 5076 (class 0 OID 0)
-- Dependencies: 235
-- Name: payouts_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.payouts_id_seq OWNED BY public.payouts.id;


--
-- TOC entry 226 (class 1259 OID 59153)
-- Name: pick_categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.pick_categories (
    id integer NOT NULL,
    process_id integer,
    name character varying(50) NOT NULL,
    price_per_pick numeric(10,2) NOT NULL,
    weight_min numeric(10,3),
    weight_max numeric(10,3),
    volume_min numeric(10,3),
    volume_max numeric(10,3)
);


ALTER TABLE public.pick_categories OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 59152)
-- Name: pick_categories_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.pick_categories_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.pick_categories_id_seq OWNER TO postgres;

--
-- TOC entry 5077 (class 0 OID 0)
-- Dependencies: 225
-- Name: pick_categories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.pick_categories_id_seq OWNED BY public.pick_categories.id;


--
-- TOC entry 232 (class 1259 OID 59198)
-- Name: picks; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.picks (
    id integer NOT NULL,
    user_id integer,
    booking_id integer,
    category_id integer,
    process_id integer,
    weight numeric(10,3),
    volume numeric(10,3),
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.picks OWNER TO postgres;

--
-- TOC entry 231 (class 1259 OID 59197)
-- Name: picks_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.picks_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.picks_id_seq OWNER TO postgres;

--
-- TOC entry 5078 (class 0 OID 0)
-- Dependencies: 231
-- Name: picks_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.picks_id_seq OWNED BY public.picks.id;


--
-- TOC entry 224 (class 1259 OID 59144)
-- Name: processes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.processes (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    description text
);


ALTER TABLE public.processes OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 59143)
-- Name: processes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.processes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.processes_id_seq OWNER TO postgres;

--
-- TOC entry 5079 (class 0 OID 0)
-- Dependencies: 223
-- Name: processes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.processes_id_seq OWNED BY public.processes.id;


--
-- TOC entry 240 (class 1259 OID 59279)
-- Name: shift_activity_log; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.shift_activity_log (
    id integer NOT NULL,
    user_id integer,
    booking_id integer,
    process_id integer,
    action_type character varying(50),
    "timestamp" timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.shift_activity_log OWNER TO postgres;

--
-- TOC entry 239 (class 1259 OID 59278)
-- Name: shift_activity_log_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.shift_activity_log_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.shift_activity_log_id_seq OWNER TO postgres;

--
-- TOC entry 5080 (class 0 OID 0)
-- Dependencies: 239
-- Name: shift_activity_log_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.shift_activity_log_id_seq OWNED BY public.shift_activity_log.id;


--
-- TOC entry 218 (class 1259 OID 59040)
-- Name: shifts; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.shifts (
    id integer NOT NULL,
    name character varying(100),
    start_time timestamp without time zone,
    end_time timestamp without time zone,
    created_at timestamp without time zone DEFAULT now()
);


ALTER TABLE public.shifts OWNER TO postgres;

--
-- TOC entry 217 (class 1259 OID 59039)
-- Name: shifts_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.shifts_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.shifts_id_seq OWNER TO postgres;

--
-- TOC entry 5081 (class 0 OID 0)
-- Dependencies: 217
-- Name: shifts_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.shifts_id_seq OWNED BY public.shifts.id;


--
-- TOC entry 238 (class 1259 OID 59263)
-- Name: user_bonus_penalty; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.user_bonus_penalty (
    id integer NOT NULL,
    user_id integer,
    amount numeric(10,2) NOT NULL,
    type character varying(10),
    reason text,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT user_bonus_penalty_type_check CHECK (((type)::text = ANY ((ARRAY['bonus'::character varying, 'penalty'::character varying])::text[])))
);


ALTER TABLE public.user_bonus_penalty OWNER TO postgres;

--
-- TOC entry 237 (class 1259 OID 59262)
-- Name: user_bonus_penalty_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.user_bonus_penalty_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.user_bonus_penalty_id_seq OWNER TO postgres;

--
-- TOC entry 5082 (class 0 OID 0)
-- Dependencies: 237
-- Name: user_bonus_penalty_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.user_bonus_penalty_id_seq OWNED BY public.user_bonus_penalty.id;


--
-- TOC entry 222 (class 1259 OID 59130)
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id integer NOT NULL,
    full_name character varying(150) NOT NULL,
    email character varying(100) NOT NULL,
    password_hash character varying(255) NOT NULL,
    role character varying(20) DEFAULT 'worker'::character varying,
    rating integer DEFAULT 50,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.users OWNER TO postgres;

--
-- TOC entry 234 (class 1259 OID 59226)
-- Name: work_hours; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.work_hours (
    id integer NOT NULL,
    user_id integer,
    process_id integer,
    date date NOT NULL,
    hours_worked numeric(5,2) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.work_hours OWNER TO postgres;

--
-- TOC entry 241 (class 1259 OID 59301)
-- Name: user_report; Type: MATERIALIZED VIEW; Schema: public; Owner: postgres
--

CREATE MATERIALIZED VIEW public.user_report AS
 SELECT u.id AS user_id,
    u.full_name,
    u.rating,
    b.shift_date,
    p.name AS process_name,
    sum(w.hours_worked) AS total_hours,
    sum(pk.price_per_pick) AS total_pick_amount,
    sum((hr.rate * w.hours_worked)) AS total_hour_amount,
    sum((COALESCE(pk.price_per_pick, (0)::numeric) + COALESCE((hr.rate * w.hours_worked), (0)::numeric))) AS total_amount
   FROM ((((((public.users u
     LEFT JOIN public.work_hours w ON ((u.id = w.user_id)))
     LEFT JOIN public.bookings b ON ((u.id = b.user_id)))
     LEFT JOIN public.processes p ON ((w.process_id = p.id)))
     LEFT JOIN public.hourly_rates hr ON ((hr.process_id = p.id)))
     LEFT JOIN public.picks pi ON ((pi.user_id = u.id)))
     LEFT JOIN public.pick_categories pk ON ((pk.id = pi.category_id)))
  GROUP BY u.id, u.full_name, u.rating, b.shift_date, p.name
  WITH NO DATA;


ALTER MATERIALIZED VIEW public.user_report OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 59129)
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO postgres;

--
-- TOC entry 5083 (class 0 OID 0)
-- Dependencies: 221
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- TOC entry 233 (class 1259 OID 59225)
-- Name: work_hours_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.work_hours_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.work_hours_id_seq OWNER TO postgres;

--
-- TOC entry 5084 (class 0 OID 0)
-- Dependencies: 233
-- Name: work_hours_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.work_hours_id_seq OWNED BY public.work_hours.id;


--
-- TOC entry 4839 (class 2604 OID 59318)
-- Name: attendance_log id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.attendance_log ALTER COLUMN id SET DEFAULT nextval('public.attendance_log_id_seq'::regclass);


--
-- TOC entry 4825 (class 2604 OID 59182)
-- Name: bookings id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings ALTER COLUMN id SET DEFAULT nextval('public.bookings_id_seq'::regclass);


--
-- TOC entry 4816 (class 2604 OID 59082)
-- Name: detailed_payments id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detailed_payments ALTER COLUMN id SET DEFAULT nextval('public.detailed_payments_id_seq'::regclass);


--
-- TOC entry 4824 (class 2604 OID 59168)
-- Name: hourly_rates id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hourly_rates ALTER COLUMN id SET DEFAULT nextval('public.hourly_rates_id_seq'::regclass);


--
-- TOC entry 4832 (class 2604 OID 59247)
-- Name: payouts id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.payouts ALTER COLUMN id SET DEFAULT nextval('public.payouts_id_seq'::regclass);


--
-- TOC entry 4823 (class 2604 OID 59156)
-- Name: pick_categories id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pick_categories ALTER COLUMN id SET DEFAULT nextval('public.pick_categories_id_seq'::regclass);


--
-- TOC entry 4828 (class 2604 OID 59201)
-- Name: picks id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.picks ALTER COLUMN id SET DEFAULT nextval('public.picks_id_seq'::regclass);


--
-- TOC entry 4822 (class 2604 OID 59147)
-- Name: processes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.processes ALTER COLUMN id SET DEFAULT nextval('public.processes_id_seq'::regclass);


--
-- TOC entry 4837 (class 2604 OID 59282)
-- Name: shift_activity_log id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.shift_activity_log ALTER COLUMN id SET DEFAULT nextval('public.shift_activity_log_id_seq'::regclass);


--
-- TOC entry 4814 (class 2604 OID 59043)
-- Name: shifts id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.shifts ALTER COLUMN id SET DEFAULT nextval('public.shifts_id_seq'::regclass);


--
-- TOC entry 4835 (class 2604 OID 59266)
-- Name: user_bonus_penalty id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.user_bonus_penalty ALTER COLUMN id SET DEFAULT nextval('public.user_bonus_penalty_id_seq'::regclass);


--
-- TOC entry 4818 (class 2604 OID 59133)
-- Name: users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- TOC entry 4830 (class 2604 OID 59229)
-- Name: work_hours id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.work_hours ALTER COLUMN id SET DEFAULT nextval('public.work_hours_id_seq'::regclass);


--
-- TOC entry 5064 (class 0 OID 59315)
-- Dependencies: 243
-- Data for Name: attendance_log; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.attendance_log (id, user_id, booking_id, arrived_at, left_at, status, created_at) FROM stdin;
\.


--
-- TOC entry 5051 (class 0 OID 59179)
-- Dependencies: 230
-- Data for Name: bookings; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.bookings (id, user_id, process_id, shift_date, start_time, end_time, status, created_at) FROM stdin;
\.


--
-- TOC entry 5041 (class 0 OID 59079)
-- Dependencies: 220
-- Data for Name: detailed_payments; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.detailed_payments (id, user_id, shift_id, process_id, hours_worked, picks_completed, rate_per_pick, rate_per_hour, total_payment, payment_date) FROM stdin;
\.


--
-- TOC entry 5049 (class 0 OID 59165)
-- Dependencies: 228
-- Data for Name: hourly_rates; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.hourly_rates (id, process_id, rate, description) FROM stdin;
\.


--
-- TOC entry 5057 (class 0 OID 59244)
-- Dependencies: 236
-- Data for Name: payouts; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.payouts (id, user_id, booking_id, total_picks, picks_amount, hours_amount, total_amount, status, created_at, paid_at) FROM stdin;
\.


--
-- TOC entry 5047 (class 0 OID 59153)
-- Dependencies: 226
-- Data for Name: pick_categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.pick_categories (id, process_id, name, price_per_pick, weight_min, weight_max, volume_min, volume_max) FROM stdin;
\.


--
-- TOC entry 5053 (class 0 OID 59198)
-- Dependencies: 232
-- Data for Name: picks; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.picks (id, user_id, booking_id, category_id, process_id, weight, volume, created_at) FROM stdin;
\.


--
-- TOC entry 5045 (class 0 OID 59144)
-- Dependencies: 224
-- Data for Name: processes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.processes (id, name, description) FROM stdin;
\.


--
-- TOC entry 5061 (class 0 OID 59279)
-- Dependencies: 240
-- Data for Name: shift_activity_log; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.shift_activity_log (id, user_id, booking_id, process_id, action_type, "timestamp") FROM stdin;
\.


--
-- TOC entry 5039 (class 0 OID 59040)
-- Dependencies: 218
-- Data for Name: shifts; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.shifts (id, name, start_time, end_time, created_at) FROM stdin;
\.


--
-- TOC entry 5059 (class 0 OID 59263)
-- Dependencies: 238
-- Data for Name: user_bonus_penalty; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.user_bonus_penalty (id, user_id, amount, type, reason, created_at) FROM stdin;
\.


--
-- TOC entry 5043 (class 0 OID 59130)
-- Dependencies: 222
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, full_name, email, password_hash, role, rating, created_at) FROM stdin;
1	Biontos	biontos11@gmail.com	SA15102006sa	worker	50	2025-09-24 23:01:59.967474
2	Biontos Biontos	biontos1@gmai.com	$2b$12$l13pbgYfepbSEmOmAOIU6eLXmvWejlGG0EAjbuzBFHTHD2UPOQ5eS	worker	50	2025-09-25 23:24:23.982331
3	Панфилов Александр Иванович	biontos111@gmail.com	$2b$12$PkWivSA42fVxWM8MAq/EE.ZxaBnJ081vUes2kz99Z1jjbMcOADGUu	worker	50	2025-09-25 23:27:07.527875
\.


--
-- TOC entry 5055 (class 0 OID 59226)
-- Dependencies: 234
-- Data for Name: work_hours; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.work_hours (id, user_id, process_id, date, hours_worked, created_at) FROM stdin;
\.


--
-- TOC entry 5085 (class 0 OID 0)
-- Dependencies: 242
-- Name: attendance_log_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.attendance_log_id_seq', 1, false);


--
-- TOC entry 5086 (class 0 OID 0)
-- Dependencies: 229
-- Name: bookings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.bookings_id_seq', 1, false);


--
-- TOC entry 5087 (class 0 OID 0)
-- Dependencies: 219
-- Name: detailed_payments_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.detailed_payments_id_seq', 1, false);


--
-- TOC entry 5088 (class 0 OID 0)
-- Dependencies: 227
-- Name: hourly_rates_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.hourly_rates_id_seq', 1, false);


--
-- TOC entry 5089 (class 0 OID 0)
-- Dependencies: 235
-- Name: payouts_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.payouts_id_seq', 1, false);


--
-- TOC entry 5090 (class 0 OID 0)
-- Dependencies: 225
-- Name: pick_categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.pick_categories_id_seq', 1, false);


--
-- TOC entry 5091 (class 0 OID 0)
-- Dependencies: 231
-- Name: picks_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.picks_id_seq', 1, false);


--
-- TOC entry 5092 (class 0 OID 0)
-- Dependencies: 223
-- Name: processes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.processes_id_seq', 1, false);


--
-- TOC entry 5093 (class 0 OID 0)
-- Dependencies: 239
-- Name: shift_activity_log_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.shift_activity_log_id_seq', 1, false);


--
-- TOC entry 5094 (class 0 OID 0)
-- Dependencies: 217
-- Name: shifts_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.shifts_id_seq', 1, false);


--
-- TOC entry 5095 (class 0 OID 0)
-- Dependencies: 237
-- Name: user_bonus_penalty_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.user_bonus_penalty_id_seq', 1, false);


--
-- TOC entry 5096 (class 0 OID 0)
-- Dependencies: 221
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 3, true);


--
-- TOC entry 5097 (class 0 OID 0)
-- Dependencies: 233
-- Name: work_hours_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.work_hours_id_seq', 1, false);


--
-- TOC entry 4850 (class 2606 OID 59140)
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- TOC entry 245 (class 1259 OID 59345)
-- Name: monthly_user_report; Type: MATERIALIZED VIEW; Schema: public; Owner: postgres
--

CREATE MATERIALIZED VIEW public.monthly_user_report AS
 SELECT u.id AS user_id,
    u.full_name,
    u.rating,
    date_trunc('month'::text, (b.shift_date)::timestamp with time zone) AS month_start,
    sum(w.hours_worked) AS total_hours_month,
    sum(pk.price_per_pick) AS total_pick_amount_month,
    sum((hr.rate * w.hours_worked)) AS total_hour_amount_month,
    sum((COALESCE(pk.price_per_pick, (0)::numeric) + COALESCE((hr.rate * w.hours_worked), (0)::numeric))) AS total_amount_month
   FROM ((((((public.users u
     LEFT JOIN public.work_hours w ON ((u.id = w.user_id)))
     LEFT JOIN public.bookings b ON ((u.id = b.user_id)))
     LEFT JOIN public.processes p ON ((w.process_id = p.id)))
     LEFT JOIN public.hourly_rates hr ON ((hr.process_id = p.id)))
     LEFT JOIN public.picks pi ON ((pi.user_id = u.id)))
     LEFT JOIN public.pick_categories pk ON ((pk.id = pi.category_id)))
  GROUP BY u.id, u.full_name, (date_trunc('month'::text, (b.shift_date)::timestamp with time zone))
  WITH NO DATA;


ALTER MATERIALIZED VIEW public.monthly_user_report OWNER TO postgres;

--
-- TOC entry 244 (class 1259 OID 59333)
-- Name: weekly_user_report; Type: MATERIALIZED VIEW; Schema: public; Owner: postgres
--

CREATE MATERIALIZED VIEW public.weekly_user_report AS
 SELECT u.id AS user_id,
    u.full_name,
    u.rating,
    date_trunc('week'::text, (b.shift_date)::timestamp with time zone) AS week_start,
    sum(w.hours_worked) AS total_hours_week,
    sum(pk.price_per_pick) AS total_pick_amount_week,
    sum((hr.rate * w.hours_worked)) AS total_hour_amount_week,
    sum((COALESCE(pk.price_per_pick, (0)::numeric) + COALESCE((hr.rate * w.hours_worked), (0)::numeric))) AS total_amount_week
   FROM ((((((public.users u
     LEFT JOIN public.work_hours w ON ((u.id = w.user_id)))
     LEFT JOIN public.bookings b ON ((u.id = b.user_id)))
     LEFT JOIN public.processes p ON ((w.process_id = p.id)))
     LEFT JOIN public.hourly_rates hr ON ((hr.process_id = p.id)))
     LEFT JOIN public.picks pi ON ((pi.user_id = u.id)))
     LEFT JOIN public.pick_categories pk ON ((pk.id = pi.category_id)))
  GROUP BY u.id, u.full_name, (date_trunc('week'::text, (b.shift_date)::timestamp with time zone))
  WITH NO DATA;


ALTER MATERIALIZED VIEW public.weekly_user_report OWNER TO postgres;

--
-- TOC entry 4870 (class 2606 OID 59322)
-- Name: attendance_log attendance_log_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.attendance_log
    ADD CONSTRAINT attendance_log_pkey PRIMARY KEY (id);


--
-- TOC entry 4858 (class 2606 OID 59186)
-- Name: bookings bookings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_pkey PRIMARY KEY (id);


--
-- TOC entry 4846 (class 2606 OID 59085)
-- Name: detailed_payments detailed_payments_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detailed_payments
    ADD CONSTRAINT detailed_payments_pkey PRIMARY KEY (id);


--
-- TOC entry 4856 (class 2606 OID 59172)
-- Name: hourly_rates hourly_rates_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hourly_rates
    ADD CONSTRAINT hourly_rates_pkey PRIMARY KEY (id);


--
-- TOC entry 4864 (class 2606 OID 59251)
-- Name: payouts payouts_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.payouts
    ADD CONSTRAINT payouts_pkey PRIMARY KEY (id);


--
-- TOC entry 4854 (class 2606 OID 59158)
-- Name: pick_categories pick_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pick_categories
    ADD CONSTRAINT pick_categories_pkey PRIMARY KEY (id);


--
-- TOC entry 4860 (class 2606 OID 59204)
-- Name: picks picks_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.picks
    ADD CONSTRAINT picks_pkey PRIMARY KEY (id);


--
-- TOC entry 4852 (class 2606 OID 59151)
-- Name: processes processes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.processes
    ADD CONSTRAINT processes_pkey PRIMARY KEY (id);


--
-- TOC entry 4868 (class 2606 OID 59285)
-- Name: shift_activity_log shift_activity_log_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.shift_activity_log
    ADD CONSTRAINT shift_activity_log_pkey PRIMARY KEY (id);


--
-- TOC entry 4844 (class 2606 OID 59046)
-- Name: shifts shifts_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.shifts
    ADD CONSTRAINT shifts_pkey PRIMARY KEY (id);


--
-- TOC entry 4866 (class 2606 OID 59272)
-- Name: user_bonus_penalty user_bonus_penalty_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.user_bonus_penalty
    ADD CONSTRAINT user_bonus_penalty_pkey PRIMARY KEY (id);


--
-- TOC entry 4848 (class 2606 OID 59142)
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- TOC entry 4862 (class 2606 OID 59232)
-- Name: work_hours work_hours_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.work_hours
    ADD CONSTRAINT work_hours_pkey PRIMARY KEY (id);


--
-- TOC entry 4888 (class 2606 OID 59328)
-- Name: attendance_log attendance_log_booking_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.attendance_log
    ADD CONSTRAINT attendance_log_booking_id_fkey FOREIGN KEY (booking_id) REFERENCES public.bookings(id);


--
-- TOC entry 4889 (class 2606 OID 59323)
-- Name: attendance_log attendance_log_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.attendance_log
    ADD CONSTRAINT attendance_log_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id);


--
-- TOC entry 4874 (class 2606 OID 59192)
-- Name: bookings bookings_process_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_process_id_fkey FOREIGN KEY (process_id) REFERENCES public.processes(id);


--
-- TOC entry 4875 (class 2606 OID 59187)
-- Name: bookings bookings_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- TOC entry 4871 (class 2606 OID 59091)
-- Name: detailed_payments detailed_payments_shift_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detailed_payments
    ADD CONSTRAINT detailed_payments_shift_id_fkey FOREIGN KEY (shift_id) REFERENCES public.shifts(id);


--
-- TOC entry 4873 (class 2606 OID 59173)
-- Name: hourly_rates hourly_rates_process_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.hourly_rates
    ADD CONSTRAINT hourly_rates_process_id_fkey FOREIGN KEY (process_id) REFERENCES public.processes(id) ON DELETE CASCADE;


--
-- TOC entry 4882 (class 2606 OID 59257)
-- Name: payouts payouts_booking_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.payouts
    ADD CONSTRAINT payouts_booking_id_fkey FOREIGN KEY (booking_id) REFERENCES public.bookings(id) ON DELETE CASCADE;


--
-- TOC entry 4883 (class 2606 OID 59252)
-- Name: payouts payouts_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.payouts
    ADD CONSTRAINT payouts_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- TOC entry 4872 (class 2606 OID 59159)
-- Name: pick_categories pick_categories_process_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pick_categories
    ADD CONSTRAINT pick_categories_process_id_fkey FOREIGN KEY (process_id) REFERENCES public.processes(id) ON DELETE CASCADE;


--
-- TOC entry 4876 (class 2606 OID 59210)
-- Name: picks picks_booking_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.picks
    ADD CONSTRAINT picks_booking_id_fkey FOREIGN KEY (booking_id) REFERENCES public.bookings(id) ON DELETE CASCADE;


--
-- TOC entry 4877 (class 2606 OID 59215)
-- Name: picks picks_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.picks
    ADD CONSTRAINT picks_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.pick_categories(id);


--
-- TOC entry 4878 (class 2606 OID 59220)
-- Name: picks picks_process_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.picks
    ADD CONSTRAINT picks_process_id_fkey FOREIGN KEY (process_id) REFERENCES public.processes(id);


--
-- TOC entry 4879 (class 2606 OID 59205)
-- Name: picks picks_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.picks
    ADD CONSTRAINT picks_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- TOC entry 4885 (class 2606 OID 59291)
-- Name: shift_activity_log shift_activity_log_booking_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.shift_activity_log
    ADD CONSTRAINT shift_activity_log_booking_id_fkey FOREIGN KEY (booking_id) REFERENCES public.bookings(id);


--
-- TOC entry 4886 (class 2606 OID 59296)
-- Name: shift_activity_log shift_activity_log_process_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.shift_activity_log
    ADD CONSTRAINT shift_activity_log_process_id_fkey FOREIGN KEY (process_id) REFERENCES public.processes(id);


--
-- TOC entry 4887 (class 2606 OID 59286)
-- Name: shift_activity_log shift_activity_log_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.shift_activity_log
    ADD CONSTRAINT shift_activity_log_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id);


--
-- TOC entry 4884 (class 2606 OID 59273)
-- Name: user_bonus_penalty user_bonus_penalty_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.user_bonus_penalty
    ADD CONSTRAINT user_bonus_penalty_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id);


--
-- TOC entry 4880 (class 2606 OID 59238)
-- Name: work_hours work_hours_process_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.work_hours
    ADD CONSTRAINT work_hours_process_id_fkey FOREIGN KEY (process_id) REFERENCES public.processes(id);


--
-- TOC entry 4881 (class 2606 OID 59233)
-- Name: work_hours work_hours_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.work_hours
    ADD CONSTRAINT work_hours_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- TOC entry 5066 (class 0 OID 59345)
-- Dependencies: 245 5068
-- Name: monthly_user_report; Type: MATERIALIZED VIEW DATA; Schema: public; Owner: postgres
--

REFRESH MATERIALIZED VIEW public.monthly_user_report;


--
-- TOC entry 5062 (class 0 OID 59301)
-- Dependencies: 241 5068
-- Name: user_report; Type: MATERIALIZED VIEW DATA; Schema: public; Owner: postgres
--

REFRESH MATERIALIZED VIEW public.user_report;


--
-- TOC entry 5065 (class 0 OID 59333)
-- Dependencies: 244 5068
-- Name: weekly_user_report; Type: MATERIALIZED VIEW DATA; Schema: public; Owner: postgres
--

REFRESH MATERIALIZED VIEW public.weekly_user_report;


-- Completed on 2025-12-01 23:53:04

--
-- PostgreSQL database dump complete
--

