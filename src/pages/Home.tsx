import { Avatar, Box, Card, Flex, Text } from "@radix-ui/themes";
import { Navigation } from "../app/navigation/Navigation";
import { index as Sidebar } from "../app/sidebar/Sidebar";

export const Home = () => {
    const users = [
        {
            name: "Teodros Girmay",
            role: "Engineering",
            img: "https://images.unsplash.com/photo-1607346256330-dee7af15f7c5?&w=64&h=64&dpr=2&q=70&crop=focalpoint&fp-x=0.67&fp-y=0.5&fp-z=1.4&fit=crop",
        },
        {
            name: "John Doe",
            role: "Design",
            img: "https://i.pravatar.cc/150?img=2",
        },
        {
            name: "Jane Smith",
            role: "Marketing",
            img: "https://i.pravatar.cc/150?img=3",
        },
        {
            name: "Diana Fernandes",
            role: "Development",
            img: "https://i.pravatar.cc/150?img=4",
        },
        {
            name: "Johnathan Devis",
            role: "Stock",
            img: "https://i.pravatar.cc/150?img=5",
        },
        {
            name: "Johnathan Devis",
            role: "Stock",
            img: "https://i.pravatar.cc/150?img=5",
        },

    ];
    return (
        <div>
            <Navigation />
            <Sidebar />
            <div className="container">
                <div className="row">
                    {users.map((x, index) => (
                        <div className="col-3" key={index}>
                            <Card>
                                <Flex gap="3" align="center">
                                    <Avatar
                                        size="3"
                                        src={x.img}
                                        radius="full"
                                        fallback={x.name[0]}
                                    />
                                    <Box>
                                        <Text size="2" weight="bold">{x.name}</Text>
                                        <div>

                                        <Text size="2" color="gray">{x.role}</Text>
                                        </div>
                                    </Box>
                                </Flex>
                            </Card>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
