import cors from "cors";
import dotenv from "dotenv";
import express from "express";

// ROUTES
import UserRoute from "./routes/userRoutes";
import AdminRoute from "./routes/adminRoutes";
import UserAuthRoute from "./routes/userAuthRoutes";
import AdminAuthRoute from "./routes/adminAuthRoutes";
import AddressRoute from "./routes/addressRoutes";
import BrandRoute from "./routes/brandRoutes";
import CategoryRoute from "./routes/categoryRoutes";
import FileRoute from "./routes/fileRoutes";
import ConfigRoute from "./routes/configRoutes";
import ProductRoute from "./routes/productRoutes";
import SampleRoute from "./routes/sampleRoutes";
import PostRoute from "./routes/postRoutes";
import CartRoute from "./routes/cartRoutes";
import SampleCartRoute from "./routes/sampleCartRoutes";
import PromoCodeRoute from "./routes/promoCodeRoutes";
import OrderRoute from "./routes/orderRoutes";
import HomeRoute from "./routes/homeRoutes";
import ProductConfigRoute from "./routes/productConfigRoutes";
import FaqRoute from "./routes/faqRoutes";
import UtilsRoute from "./routes/contentRoutes";
import DistributorRoute from "./routes/distributorRoutes";
import DashboardRoute from "./routes/dashboardRoute";

// MIDDLEWARE
import { rootMiddleware } from "./middlewares/headerMiddleware";
import { fileServeMiddleware } from "./middlewares/fileServeMiddleware";
import { requestCounterMiddleware } from "./utils/checkRoute";
import { corsOptions, helmetFn, limiter } from "./lib/utils";

dotenv.config();
const app = express();
app.use("/uploads", fileServeMiddleware);
app.use(helmetFn);
app.use(limiter);
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(rootMiddleware);

// START DEBUG
app.use(requestCounterMiddleware);
// END DEBUG

app.use("/v1/api/auth", UserAuthRoute);
app.use("/v1/api/admin/auth", AdminAuthRoute);
app.use("/v1/api", HomeRoute);
app.use("/v1/api/product-config", ProductConfigRoute);
app.use("/v1/api/users", UserRoute);
app.use("/v1/api/admin", AdminRoute);
app.use("/v1/api/brand", BrandRoute);
app.use("/v1/api/posts", PostRoute);
app.use("/v1/api/address", AddressRoute);
app.use("/v1/api/category", CategoryRoute);
app.use("/v1/api/files", FileRoute);
app.use("/v1/api/config", ConfigRoute);
app.use("/v1/api/products", ProductRoute);
app.use("/v1/api/samples", SampleRoute);
app.use("/v1/api", CartRoute);
app.use("/v1/api/user", SampleCartRoute);
app.use("/v1/api/orders", OrderRoute);
app.use("/v1/api/promo-code", PromoCodeRoute);
app.use("/v1/api/faqs", FaqRoute);
app.use("/v1/api/contents", UtilsRoute);
app.use("/v1/api/distributors", DistributorRoute);
app.use("/v1/api/dashboard", DashboardRoute);

const PORT = process.env.SERVER_PORT || 8080;

app.listen(PORT, () => {
  console.log(`SERVER IS RUNNING http://localhost:${PORT}`);
});
