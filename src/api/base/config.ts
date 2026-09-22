import AxiosService from './axios';
import AuthAPI from '../core/auth';
import UserAPI from '../core/user';
import AccountAPI from '../core/account';
import StorageAPI from '../core/storage';
import WorkspaceAPI from '../core/workspace';
import RecruitmentAPI from '../core/recruitment';
import InvitationAPI from '../core/invitation';
import InterviewAPI from '../core/interview';
import CandidateAPI from '../core/candidate';

class APIClient {
    public auth: AuthAPI;
    public user: UserAPI;
    public account: AccountAPI;
    public storage: StorageAPI;
    public workspace: WorkspaceAPI;
    public recruitment: RecruitmentAPI;
    public invitation: InvitationAPI;
    public interview: InterviewAPI;
    public candidate: CandidateAPI;

    constructor() {
        const axiosService = new AxiosService();
        this.auth = new AuthAPI(axiosService);
        this.user = new UserAPI(axiosService);
        this.account = new AccountAPI(axiosService);
        this.storage = new StorageAPI(axiosService);
        this.workspace = new WorkspaceAPI(axiosService);
        this.recruitment = new RecruitmentAPI(axiosService);
        this.invitation = new InvitationAPI(axiosService);
        this.interview = new InterviewAPI(axiosService);
        this.candidate = new CandidateAPI(axiosService);
    }
}

/** App-wide API client. */
export const WavvyAPI = new APIClient();
