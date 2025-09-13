
import SectionTitle from '../../components/SectionTitle/SectionTitle'
import MenuItem from '../../Shared/MenuItem/MenuItem';
import useMenu from '../../hooks/useMenu';
export default function PopularMenu() {
    const [menu] = useMenu();
    const popular = menu.filter(item => item.category === 'popular');

  return (
    <section className='mb-12'>
        <SectionTitle heading={"Check it out"}
                subHeading={"FROM OUR MENU"}>
        </SectionTitle>
        <div className='grid md:grid-cols-2 gap-4'>
            {
                popular.map(item => <MenuItem
                key={item._id}
                item={item}
                >
                </MenuItem>)
            }
            <button className="btn btn-outline border-0 border-b-4 mt-10">Read More</button>
        </div>
    </section>
  )
}
