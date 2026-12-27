import React from 'react'
import { Link } from 'react-router-dom'
import { MdOutlineMenuBook, MdOutlineCalendarMonth, MdOutlineShoppingCart } from 'react-icons/md'

import { useAuthStore } from '../../stores/authStore'
import './HomePage.scss'

function HomePage(): React.ReactNode {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn())

  return (
    <>
      {/* ── Hero ── */}
      <div className='home-banner'>
        <div className='home-banner__content'>
          <h1 className='home-banner__title heading'>Plan smarter.<br />Waste less.</h1>
          <p className='home-banner__subtitle'>
            Discover recipes, build your weekly meal plan, and get a combined
            grocery list all in one place.
          </p>
          <div className='home-banner__actions'>
            <Link className='button home-banner__cta' to='/make-weekplan'>
              Start planning
            </Link>
            <a className='button home-banner__cta home-banner__cta--outline' href='#how-it-works'>
              How it works
            </a>
          </div>
        </div>
      </div>

      {/* ── Why it matters ── */}
      <section className='home-section home-section--warm'>
        <div className='home-section__inner'>
          <p className='home-section__label'>The food waste problem</p>
          <h2 className='home-section__title'>We throw away more than we think</h2>
          <p className='home-section__body'>
            Globally, more than a third of all food produced never gets eaten — most of it
            perfectly edible. Poor planning leads to forgotten ingredients, last-minute
            takeaways, and overflowing bins. Foodie Planner helps you shop for exactly
            what you need and use everything you buy.
          </p>
          <div className='home-stats'>
            <div className='home-stat'>
              {/* https://food.ec.europa.eu/food-safety/food-waste_en */}
              <span className='home-stat__number'>1 in 3</span>
              <span className='home-stat__label'>meals produced globally is never eaten</span>
            </div>
            <div className='home-stat'>
              {/* its actually 69 kg, but people started making jokes so I did some creative changes :) */}
              <span className='home-stat__number'>70 kg</span>
              <span className='home-stat__label'>of food per person is wasted across the EU every year</span>
            </div>
            <div className='home-stat'>
              <span className='home-stat__number'>10 min</span>
              <span className='home-stat__label'>is all it takes to plan your week</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className='home-section' id='how-it-works'>
        <div className='home-section__inner'>
          <p className='home-section__label'>How it works</p>
          <h2 className='home-section__title'>Three steps to a smarter week</h2>
          <div className='home-steps'>
            <div className='home-step'>
              <div className='home-step__icon'><MdOutlineMenuBook /></div>
              <span className='home-step__number'>01</span>
              <h3 className='home-step__title'>Browse recipes</h3>
              <p className='home-step__body'>
                Browse thousands of recipes or search for something specific. Save
                your favourites to come back to anytime.
              </p>
            </div>
            <div className='home-step__divider' />
            <div className='home-step'>
              <div className='home-step__icon'><MdOutlineCalendarMonth /></div>
              <span className='home-step__number'>02</span>
              <h3 className='home-step__title'>Build your meal plan</h3>
              <p className='home-step__body'>
                Select the meals you want this week and organise them into a named
                plan you can revisit and edit anytime.
              </p>
            </div>
            <div className='home-step__divider' />
            <div className='home-step'>
              <div className='home-step__icon'><MdOutlineShoppingCart /></div>
              <span className='home-step__number'>03</span>
              <h3 className='home-step__title'>Shop smarter</h3>
              <p className='home-step__body'>
                Download a single combined grocery list — duplicate ingredients are
                merged automatically so you only buy exactly what you need.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA footer ── */}
      <section className='home-cta'>
        <div className='home-section__inner home-cta__inner'>
          {isLoggedIn ? (
            <>
              <h2 className='home-cta__title'>Ready to plan your week?</h2>
              <p className='home-cta__body'>
                Head to your meal plans and start building.
              </p>
              <Link className='home-cta__button' to='/make-weekplan'>
                Go to planner
              </Link>
            </>
          ) : (
            <>
              <h2 className='home-cta__title'>Join Foodie Planner for free</h2>
              <p className='home-cta__body'>
                Create an account to save meal plans, favourite recipes, and grocery lists.
              </p>
              <div className='home-cta__actions'>
                <Link className='home-cta__button' to='/auth?mode=register'>
                  Sign up free
                </Link>
                <Link className='home-cta__login link ' to='/auth?mode=login'>
                  Already have an account? Log in
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}

export default HomePage
