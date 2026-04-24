import { useState, useEffect, useCallback } from 'react';
import { SegmentedControl, BottomSheet, Button, Spacing, Badge } from '@toss/tds-mobile';
import { adaptive } from '@toss/tds-colors';
import {
  menuItems,
  mealCategories,
  getCurrentMealCategory,
  getTimeGreeting,
  getMealLabel,
  getMealEmoji,
  type MealCategory,
  type MenuItem,
} from './data';
import './index.css';

function App() {
  const [selectedCategory, setSelectedCategory] = useState<MealCategory>(getCurrentMealCategory());
  const [selectedMenu, setSelectedMenu] = useState<MenuItem | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const filteredMenus = menuItems.filter((item) => item.category === selectedCategory);
  const greeting = getTimeGreeting();
  const currentMeal = getCurrentMealCategory();

  const handleMenuClick = useCallback((menu: MenuItem) => {
    setSelectedMenu(menu);
    setIsSheetOpen(true);
  }, []);

  const handleCloseSheet = useCallback(() => {
    setIsSheetOpen(false);
    setTimeout(() => setSelectedMenu(null), 300);
  }, []);

  // Scroll-reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selectedCategory]);

  const tagColorMap: Record<string, string> = {
    recommend: 'tag-recommend',
    popular: 'tag-popular',
    healthy: 'tag-healthy',
    quick: 'tag-quick',
  };

  const tagBgMap: Record<string, { bg: string; color: string }> = {
    recommend: { bg: '#e8f3ff', color: '#3182f6' },
    popular: { bg: '#fff0ed', color: '#f04452' },
    healthy: { bg: '#e8faf5', color: '#00b893' },
    quick: { bg: '#f8f0ff', color: '#8b5cf6' },
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section" id="hero">
        <div className="hero-time-badge">
          {getMealEmoji(currentMeal)} 지금은 {getMealLabel(currentMeal)} 시간
        </div>
        <p className="hero-greeting">{greeting}</p>
        <h1 className="hero-title">
          오늘은
          <br />
          뭐먹지? 🤔
        </h1>
        <p className="hero-subtitle">시간에 딱 맞는 메뉴를 추천해 드릴게요</p>
        <img src="/food_hero.png" alt="음식 일러스트" className="hero-image" />
      </section>

      {/* Category Selector */}
      <div className="segment-wrapper">
        <SegmentedControl
          size="large"
          value={selectedCategory}
          onChange={(v) => setSelectedCategory(v as MealCategory)}
        >
          {mealCategories.map((cat) => (
            <SegmentedControl.Item key={cat.key} value={cat.key}>
              {cat.emoji} {cat.label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>
      </div>

      {/* Section Info */}
      <div className="section-container">
        <div className="section-title-area">
          <div className="section-title">
            {getMealEmoji(selectedCategory)} {getMealLabel(selectedCategory)} 추천 메뉴
          </div>
          <p className="section-desc">
            {mealCategories.find((c) => c.key === selectedCategory)?.timeRange} · 총 {filteredMenus.length}개 메뉴
          </p>
        </div>

        {/* Menu Grid */}
        <div className="menu-grid">
          {filteredMenus.map((menu, idx) => (
            <div
              key={menu.id}
              className="menu-card fade-in"
              style={{ animationDelay: `${idx * 80}ms` }}
              onClick={() => handleMenuClick(menu)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleMenuClick(menu)}
              id={`menu-card-${menu.id}`}
            >
              <span className="menu-card-emoji">{menu.emoji}</span>
              <div className="menu-card-name">{menu.name}</div>
              <div className="menu-card-desc">{menu.shortDesc}</div>
              <span className={`menu-card-tag ${tagColorMap[menu.tagType]}`}>
                {menu.tags[0]}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Spacing size={8} />

      {/* All menus list */}
      <div className="section-container" style={{ background: '#f7f8fa', padding: '0 0 8px' }}>
        <div className="section-title-area">
          <div className="section-title">📋 전체 추천 리스트</div>
          <p className="section-desc">카드를 눌러 상세 정보를 확인해 보세요</p>
        </div>
        <div className="menu-list">
          {filteredMenus.map((menu, idx) => (
            <div
              key={menu.id}
              className="menu-list-item scroll-reveal"
              onClick={() => handleMenuClick(menu)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleMenuClick(menu)}
              id={`menu-list-${menu.id}`}
            >
              <span className="menu-list-emoji">{menu.emoji}</span>
              <div className="menu-list-info">
                <div className="menu-list-name">{menu.name}</div>
                <div className="menu-list-sub">
                  {menu.calories} · {menu.prepTime} · {menu.price}
                </div>
              </div>
              <span className="menu-list-arrow">›</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-logo">🍽️ 오늘은 뭐먹지?</div>
        <p className="footer-desc">
          매일 식사 고민을 해결해주는
          <br />
          시간 맞춤 메뉴 추천 서비스
        </p>
      </footer>

      {/* Detail Bottom Sheet */}
      <BottomSheet open={isSheetOpen} onClose={handleCloseSheet}>
        <BottomSheet.Header>
          <BottomSheet.HeaderDescription>
            {selectedMenu ? `${getMealLabel(selectedMenu.category)} 메뉴 상세` : ''}
          </BottomSheet.HeaderDescription>
        </BottomSheet.Header>

        {selectedMenu && (
          <div className="detail-container">
            <span className="detail-emoji">{selectedMenu.emoji}</span>
            <div className="detail-name">{selectedMenu.name}</div>
            <div className="detail-category">
              {getMealEmoji(selectedMenu.category)} {getMealLabel(selectedMenu.category)} · {selectedMenu.tags.join(' · ')}
            </div>

            <div className="detail-tags">
              {selectedMenu.tags.map((tag) => (
                <span
                  key={tag}
                  className="detail-tag"
                  style={{
                    background: tagBgMap[selectedMenu.tagType].bg,
                    color: tagBgMap[selectedMenu.tagType].color,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="detail-divider" />

            <div className="detail-section-title">✨ 소개</div>
            <p className="detail-text">{selectedMenu.description}</p>

            <div className="detail-info-grid">
              <div className="detail-info-item">
                <div className="detail-info-label">칼로리</div>
                <div className="detail-info-value">{selectedMenu.calories}</div>
              </div>
              <div className="detail-info-item">
                <div className="detail-info-label">조리시간</div>
                <div className="detail-info-value">{selectedMenu.prepTime}</div>
              </div>
              <div className="detail-info-item">
                <div className="detail-info-label">난이도</div>
                <div className="detail-info-value">{selectedMenu.difficulty}</div>
              </div>
              <div className="detail-info-item">
                <div className="detail-info-label">가격대</div>
                <div className="detail-info-value">{selectedMenu.price}</div>
              </div>
            </div>

            <div className="detail-section-title">🥘 주요 재료</div>
            <p className="detail-text">{selectedMenu.ingredients.join(', ')}</p>

            <div className="detail-tip">
              <div className="detail-tip-title">💡 꿀팁!</div>
              <div className="detail-tip-text">{selectedMenu.tip}</div>
            </div>

            <Spacing size={8} />

            <Button
              style={{ width: '100%' }}
              onClick={handleCloseSheet}
            >
              닫기
            </Button>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}

export default App;