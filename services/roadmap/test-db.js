"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const RoadmapSchema = new mongoose_1.default.Schema({
    modules: [{
            week: String,
            title: String,
            description: String,
            topics: [mongoose_1.default.Schema.Types.Mixed],
            quizzes: [mongoose_1.default.Schema.Types.Mixed]
        }]
}, { strict: false });
const Roadmap = mongoose_1.default.models.Roadmap || mongoose_1.default.model('Roadmap', RoadmapSchema);
function check() {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        yield mongoose_1.default.connect(process.env.MONGODB_URI || '');
        const r = yield Roadmap.findOne().sort({ createdAt: -1 });
        console.log(JSON.stringify((_a = r === null || r === void 0 ? void 0 : r.modules) === null || _a === void 0 ? void 0 : _a[0], null, 2));
        process.exit(0);
    });
}
check();
