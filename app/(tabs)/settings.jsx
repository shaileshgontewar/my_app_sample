import ListItem from "@/components/ListItem";
import PageContainer from "@/components/PageContainer";

export default function Settings() {
  return (
    <PageContainer>
      <ListItem icon="person-outline" title="Edit Profile" />
      <ListItem icon="lock-closed-outline" title="Change Password" />
      <ListItem icon="moon-outline" title="Dark Mode" />
      <ListItem icon="help-circle-outline" title="Help & Support" />
    </PageContainer>
  );
}
