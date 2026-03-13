import { Feather, Ionicons, MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const PRIMARY_COLOR = '#ea1d2c';
const TEXT_DARK = '#1a1a1a';
const TEXT_MUTED = '#717171';

export default function Ifood() {

  const categories = [
    { 
      id: '1',
      name: 'Restaurantes', 
      icon: 'restaurant' 
    },
    { 
      id: '2',
      name: 'Mercados', 
      icon: 'storefront' 
    },
    { 
      id: '3',
      name: 'Clube iFood', 
      icon: 'star-outline' 
    },
    { 
      id: '4',
      name: 'Farmácias',
      icon: 'local-pharmacy' 
    },
    { 
      id: '5',
      name: 'Pet shops',
      icon: 'pets' 
    },
    { 
      id: '6',
      name: 'Express',
      icon: 'bolt' 
    },
    { 
      id: '7',
      name: 'Bebidas',
      icon: 'local-drink' 
    },
    { 
      id: '8',
      name: 'Shopping',
      icon: 'shopping-bag' 
    },
  ];
  const Logos = [
    { 
      id: '1',
      uri: 'https://static.ifood-static.com.br/image/upload/t_thumbnail/logosgde/a5ba1002-ec60-4eae-9ee7-e57a7c338d95/201910040856_AM7v_i.png'
    },
    { 
      id: '2',
      uri: 'https://static.ifood-static.com.br/image/upload/t_medium/logosgde/a7f3b963-f43b-44c9-bd09-f9bf61773efc/202407310947_hx6Y_i.jpg?imwidth=256'
    },
    { 
      id: '3',
      uri: 'https://static.ifood-static.com.br/image/upload/t_thumbnail/logosgde/03b93148-e21a-436f-a3fa-5168a9d34672/202105121748_xSVC_i.jpg'
    },
    { 
      id: '4',
      uri: 'https://static.ifood-static.com.br/image/upload/t_thumbnail/logosgde/bcf2cb8d-057f-46a4-abfc-99678a7e1cc9/202601121022_Rq6c_.jpeg'
    },
    { 
      id: '5',
      uri: 'https://static.ifood-static.com.br/image/upload/t_thumbnail/logosgde/bc5f7eaa-f9cc-4764-9f61-537db0da1c86/202312051251_xifZ_i.jpg'
    },
    { 
      id: '6',
      uri: 'https://static.ifood-static.com.br/image/upload/t_thumbnail/logosgde/ee663ee6-3129-4788-82f4-bfa4d77ad797/202303131434_sPQO_i.jpg'
    },
    { 
      id: '7',
      uri: 'https://static.ifood-static.com.br/image/upload/t_thumbnail/logosgde/1ce816f0-7db4-4d0e-9780-a8ae5fcdc83c/202406171927_3ShW_i.jpg'
    },    
  ];
  const promotions = [
    { 
      id: '1', 
      title: 'Pizza Calabresa G (8 fatias)', 
      currentPrice: 'R$ 54,90', 
      oldPrice: 'R$ 89,90', 
      uri: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/bcf2cb8d-057f-46a4-abfc-99678a7e1cc9/202302012042_K0XX_i.jpg',
      deliveryTime: '25-35 min',
      deliveryFee: 'Grátis'
    },
    { 
      id: '2', 
      title: 'Combo dog frango', 
      currentPrice: 'R$ 29,90', 
      oldPrice: 'R$ 35,00', 
      uri: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/a5ba1002-ec60-4eae-9ee7-e57a7c338d95/202309251057_GP0E_i.jpg',
      deliveryTime: '15-25 min',
      deliveryFee: 'R$ 4,00' 
    },
    { 
      id: '3', 
      title: 'Dia de Los Muertos', 
      currentPrice: 'R$ 39,99', 
      oldPrice: 'R$ 48,00', 
      uri: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/008034fb-9ad3-4858-b8b5-abf4361a0335/202505282256_4129_.jpeg',
      deliveryTime: '60-70 min',
      deliveryFee: 'R$ 3,00' 
    },
    { 
      id: '4', 
      title: 'Smash burger duplo', 
      currentPrice: 'R$ 34,99', 
      oldPrice: 'R$ 58,00', 
      uri: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/d2058871-4af3-4597-a4b8-6287447218d5/202011021408_ILGB_f.png',
      deliveryTime: '30-40 min',
      deliveryFee: 'Grátis' 
    },
    { 
      id: '5', 
      title: 'Pizza Gratinata', 
      currentPrice: 'R$ 49,99', 
      oldPrice: 'R$ 68,00', 
      uri: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/03b93148-e21a-436f-a3fa-5168a9d34672/202311261949_3FLF_i.jpg',
      deliveryTime: '20-30 min',
      deliveryFee: 'R$ 7,00' 
    },
    { 
      id: '6', 
      title: 'Simples Burguer: lanche, batata e pão de mel', 
      currentPrice: 'R$ 39,99', 
      oldPrice: 'R$ 58,00', 
      uri: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/bc5f7eaa-f9cc-4764-9f61-537db0da1c86/202601271533_GV61_i.jpg',
      deliveryTime: '35-45 min',
      deliveryFee: 'Grátis' 
    },
  ];
  const banners = [
    { 
      id: '1', 
      uri: 'https://static.ifood-static.com.br/image/upload/t_high/discoveries/SEMANACONSUMIDORFevereiroCapaPrincipal_PGoa.png?imwidth=1920'
    },
    { 
      id: '2', 
      uri: 'https://static.ifood-static.com.br/image/upload/t_high/discoveries/1201SMHOUSE23759100DIASHamburgercomEGCapaPrincipal_qfZE.png?imwidth=1920'
    },
    { 
      id: '3', 
      uri: 'https://static.ifood-static.com.br/image/upload/t_high/discoveries/1201SMHOUSE23759100DIASPizzacomPromoCapaPrincipal_yBUG.png?imwidth=1920'
    },
    { 
      id: '4', 
      uri: 'https://static.ifood-static.com.br/image/upload/t_high/discoveries/destaquesexclusivos_JdqF.png?imwidth=1920'
    },
    { 
      id: '5', 
      uri: 'https://static.ifood-static.com.br/image/upload/t_high/discoveries/1201SMHOUSE23759100DIASRestaurantescomEGCapaPrincipal_Qdh2.png?imwidth=1920'
    },
  ];
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <TouchableOpacity style={styles.addressContainer}>
            <Text style={styles.addressText}>Rua Londrina, 15</Text>
            <Feather name="chevron-down" size={16} color={PRIMARY_COLOR} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.bellContainer}>
            <Feather name="bell" size={24} color={PRIMARY_COLOR} />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationText}>1</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.categoriesContainer}>
          {categories.map((item) => (
            <TouchableOpacity key={item.id} style={styles.categoryItem} activeOpacity={0.7}>
              <View style={styles.categoryIconContainer}>
                <MaterialIcons name={item.icon as any} size={28} color={TEXT_MUTED} />
              </View>
              <Text style={styles.categoryText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.bannerContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={{ paddingHorizontal: 16 }}
          >
            {banners.map((item) => (
              <TouchableOpacity key={item.id} activeOpacity={0.8}>
                <Image 
                  source={{ uri: item.uri }} 
                  style={styles.bannerImage} 
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Promoções com entrega grátis</Text>
            <TouchableOpacity>
              <Text style={styles.seeMore}>Ver mais</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
            <View style={{ flexDirection: 'column', flexWrap: 'wrap', height: 230, alignContent: 'flex-start' }}>
              {promotions.map((item) => (
                <TouchableOpacity key={item.id} style={[styles.promoCard, { marginBottom: 12 }]} activeOpacity={0.7}>
                  <Image 
                    source={{ uri: item.uri }} 
                    style={styles.promoImage} 
                  />
                  <View style={styles.promoInfo}>
                    <Text style={styles.promoTitle} numberOfLines={1}>{item.title}</Text>
                    <View style={styles.priceRow}>
                      <Text style={styles.currentPrice}>{item.currentPrice}</Text>
                      <Text style={styles.oldPrice}>{item.oldPrice}</Text>
                    </View>
                    <Text style={styles.deliveryInfo}>
                      {item.deliveryTime} • <Text style={item.deliveryFee === 'Grátis' ? styles.freeDelivery : {}}>{item.deliveryFee}</Text></Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        <View style={[styles.sectionContainer, { marginBottom: 30 }]}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Cupom e entrega grátis</Text>
              <Text style={styles.sectionSubtitle}>Use seu cupom aqui!</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.seeMore}>Ver mais</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
            {Logos.map((item) => (
              <TouchableOpacity key={item.id} style={styles.storeCircleContainer} activeOpacity={0.7}>
                <Image 
                  source={{ uri: item.uri }}
                  style={styles.storeLogo} 
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home" size={24} color={TEXT_DARK} />
          <Text style={styles.navTextActive}>Início</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="search" size={24} color={TEXT_MUTED} />
          <Text style={styles.navText}>Busca</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="storefront-outline" size={24} color={TEXT_MUTED} />
          <Text style={styles.navText}>Loja iFood</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="receipt-outline" size={24} color={TEXT_MUTED} />
          <Text style={styles.navText}>Pedidos</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <View>
            <Ionicons name="person-outline" size={24} color={TEXT_MUTED} />
            <View style={styles.navBadge} />
          </View>
          <Text style={styles.navText}>Perfil</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}
  const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    width: '100%',
    maxWidth: 420, 
    alignSelf: 'center',
    borderWidth: Platform.OS === 'web' ? 1 : 0,
    borderColor: '#e0e0e0',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  addressText: {
    fontSize: 15,
    fontWeight: '700',
    color: TEXT_DARK,
  },
  bellContainer: {
    position: 'absolute',
    right: 16,
  },
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 10,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  notificationText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
    marginTop: 10,
  },
  categoryItem: {
    width: '25%',
    alignItems: 'center',
    marginBottom: 16,
  },
  categoryIconContainer: {
    width: 65,
    height: 65,
    backgroundColor: '#f7f7f7',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    color: '#3e3e3e',
    textAlign: 'center',
    fontWeight: '500',
  },
  bannerContainer: {
    marginTop: 8,
    marginBottom: 24,
  },
  bannerImage: {
    width: 320,
    height: 150,
    borderRadius: 12,
    marginRight: 12,
    backgroundColor: '#eaeaea',
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: TEXT_DARK,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: TEXT_MUTED,
    marginTop: 2,
  },
  seeMore: {
    color: PRIMARY_COLOR,
    fontSize: 14,
    fontWeight: '600',
  },
  promoCard: {
    flexDirection: 'row',
    width: 270,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    borderRadius: 8,
    padding: 12,
    marginRight: 12,
    backgroundColor: '#fff',
  },
  promoImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 12,
  },
  promoInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  promoTitle: {
    fontSize: 14,
    color: TEXT_DARK,
    fontWeight: '500',
    marginBottom: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  currentPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#50a773', 
  },
  oldPrice: {
    fontSize: 12,
    color: '#a6a6a6',
    textDecorationLine: 'line-through',
  },
  deliveryInfo: {
    fontSize: 12,
    color: TEXT_MUTED,
  },
  freeDelivery: {
    color: '#50a773',
    fontWeight: 'bold',
  },
  storeCircleContainer: {
    marginRight: 16,
    alignItems: 'center',
  },
  storeLogo: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 24 : 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navTextActive: {
    fontSize: 10,
    color: TEXT_DARK,
    marginTop: 4,
    fontWeight: 'bold',
  },
  navText: {
    fontSize: 10,
    color: TEXT_MUTED,
    marginTop: 4,
    fontWeight: '500',
  },
  navBadge: {
    position: 'absolute',
    top: 0,
    right: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: PRIMARY_COLOR,
    borderWidth: 1,
    borderColor: '#fff',
  }
});