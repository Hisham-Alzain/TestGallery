import { UserForm } from "@/modules/users/ui/UserForm";
import { useRouter } from "next/router";

const AddUserPage = () => {
    const { query } = useRouter();
    const userId = query.id;

    return <UserForm userId={userId} />;
};
export default AddUserPage;
